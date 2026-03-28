import { generateText } from 'ai';

export async function POST(req: Request) {
  const { subjects, sessions, streaks } = await req.json();

  const sessionsSummary = subjects.map((subject: any) => {
    const subjectSessions = sessions.filter((s: any) => s.subjectId === subject.id);
    const totalHours = subjectSessions.reduce((sum: number, s: any) => sum + s.duration / 60, 0);
    return {
      name: subject.name,
      target: subject.targetHoursPerWeek,
      actual: Math.round(totalHours * 10) / 10,
      sessions: subjectSessions.length,
    };
  });

  const prompt = `As an AI study coach, analyze the following student's learning data and provide personalized recommendations:

Subject Progress:
${sessionsSummary.map((s: any) => `- ${s.name}: ${s.actual}h studied (target: ${s.target}h/week, ${s.sessions} sessions)`).join('\n')}

Current Streak: ${streaks.currentStreak} days
Longest Streak: ${streaks.longestStreak} days

Based on this data, provide:
1. 3-4 personalized study recommendations
2. Areas where the student is excelling
3. Subjects that need more attention
4. Specific strategies to improve the current streak

Format your response with clear sections and actionable advice.`;

  try {
    const result = await generateText({
      model: 'openai/gpt-4-mini',
      prompt,
      temperature: 0.7,
      maxTokens: 1000,
    });

    return Response.json({
      recommendations: result.text,
    });
  } catch (error) {
    console.error('Error generating recommendations:', error);
    return Response.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    );
  }
}
