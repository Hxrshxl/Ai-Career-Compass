"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { z } from "zod/v4"; // the SDK helper needs Zod 4 schemas
import { generateObject, generateText, userInput } from "@/lib/ai";

const QuizSchema = z.object({
  questions: z
    .array(
      z.object({
        question: z.string(),
        options: z.array(z.string()).describe("Exactly 4 answer options"),
        correctAnswer: z.string().describe("Must be exactly one of the options"),
        explanation: z.string(),
      }),
    )
    .describe("Exactly 10 questions"),
});

export async function generateQuiz() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    select: {
      industry: true,
      skills: true,
    },
  });

  if (!user) throw new Error("User not found");

  const prompt = `Generate 10 multiple-choice technical interview questions for a professional in this industry: ${userInput(
    user.industry,
  )}${user.skills?.length ? `\nTheir skills: ${userInput(user.skills.join(", "))}` : ""}
Each question has exactly 4 options, and correctAnswer must be copied exactly from the options.
Mix difficulty from fundamentals to senior level, and explain each answer in one or two sentences.`;

  try {
    const quiz = await generateObject(prompt, QuizSchema);
    // Drop any question whose answer isn't one of its options.
    return quiz.questions.filter((q) => q.options.length === 4 && q.options.includes(q.correctAnswer));
  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("Failed to generate quiz questions");
  }
}

export async function saveQuizResult(questions, answers, score) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  const questionResults = questions.map((q, index) => ({
    question: q.question,
    answer: q.correctAnswer,
    userAnswer: answers[index],
    isCorrect: q.correctAnswer === answers[index],
    explanation: q.explanation,
  }));

  // Get wrong answers
  const wrongAnswers = questionResults.filter((q) => !q.isCorrect);

  // Only generate improvement tips if there are wrong answers
  let improvementTip = null;
  if (wrongAnswers.length > 0) {
    const wrongQuestionsText = wrongAnswers
      .map(
        (q) =>
          `Question: ${q.question}\nCorrect answer: ${q.answer}\nUser's answer: ${q.userAnswer}`
      )
      .join("\n\n");

    const improvementPrompt = `
      The user got these technical interview questions wrong (industry: ${user.industry}):

      ${userInput(wrongQuestionsText)}

      Based on these mistakes, provide a concise, specific improvement tip.
      Focus on the knowledge gaps revealed by these wrong answers.
      Keep the response under 2 sentences and make it encouraging.
      Don't explicitly mention the mistakes, instead focus on what to learn/practice.
    `;

    try {
      improvementTip = await generateText(improvementPrompt, { effort: "low", maxTokens: 4000 });
    } catch (error) {
      console.error("Error generating improvement tip:", error);
      // Continue without improvement tip if generation fails
    }
  }

  try {
    const assessment = await db.assessment.create({
      data: {
        userId: user.id,
        quizScore: score,
        questions: questionResults,
        category: "Technical",
        improvementTip,
      },
    });

    return assessment;
  } catch (error) {
    console.error("Error saving quiz result:", error);
    throw new Error("Failed to save quiz result");
  }
}

export async function getAssessments() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  try {
    const assessments = await db.assessment.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    return assessments;
  } catch (error) {
    console.error("Error fetching assessments:", error);
    throw new Error("Failed to fetch assessments");
  }
}
