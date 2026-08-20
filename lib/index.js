import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "周报写法";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "weekly_report",
    description: "周报写法：按参数返回结构化方法。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  return { output: { structure: ["本周完成（成果+数字）", "进行中（进度+阻塞）", "下周计划", "需要领导支持的"], note: "周报公式：成果量化+阻塞明确+下一步清晰。别只写'做了xx'，要写'xx，结果y'" } };
})(args),
  }));
}

export { apply, inject, name };
