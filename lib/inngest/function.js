import { db } from "@/lib/prisma";
import { inngest } from "./client";
import { generateIndustryInsights as askClaudeForInsights } from "@/lib/ai";

export const refreshIndustryInsights = inngest.createFunction(
  { id: "refresh-industry-insights", name: "Refresh Industry Insights" },
  { cron: "0 0 * * 0" }, // Run every Sunday at midnight
  async ({ event, step }) => {
    const industries = await step.run("Fetch industries", async () => {
      return await db.industryInsight.findMany({
        select: { industry: true },
      });
    });

    for (const { industry } of industries) {
      const insights = await step.run(`Generate ${industry} insights`, () =>
        askClaudeForInsights(industry)
      );

      await step.run(`Update ${industry} insights`, async () => {
        await db.industryInsight.update({
          where: { industry },
          data: {
            ...insights,
            lastUpdated: new Date(),
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
        });
      });
    }
  }
);
