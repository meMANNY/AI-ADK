import { FunctionTool, LlmAgent } from "@google/adk";
import { z } from "zod";
const getTime = new FunctionTool({
    name: 'get_current_time',
    description: 'Get the current time',
    parameters: z.object({
        city: z.string().describe('the name of the city for which to retrieve the current time'),
    }),
    execute: ({ city }) => {
        return {
            status: 'success',
            report: `The current time in ${city} is ${new Date().toLocaleTimeString()}`,
        };
    },
});
export const rootAgent = new LlmAgent({
    name: 'hello_time_agent',
    model: 'gemini-2.5-flash',
    description: 'A helpful assistant that can get the current time',
    instruction: `You are a helpful assistant that tells the current time in a city.
                Use the 'getTime' tool for this purpose.`,
    tools: [getTime],
});
//# sourceMappingURL=agent.js.map