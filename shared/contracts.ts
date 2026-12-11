import {
  PluginAttachmentSearchPayloadSchema,
  defineAttachmentSource,
  defineRpc,
} from "@getpaseo/plugin";
import { z } from "zod";

export const searchSessionsRpc = defineRpc({
  name: "sessions.search",
  input: z.object({
    query: z.string().optional().default(""),
  }),
  output: PluginAttachmentSearchPayloadSchema,
});

export const sessionContextSource = defineAttachmentSource({
  id: "paseo-session",
  title: "历史会话",
  icon: "History",
  pickerTitle: "选择要引用的历史会话",
  searchPlaceholder: "按标题、目录、Provider 或 ID 搜索...",
  search: searchSessionsRpc,
});
