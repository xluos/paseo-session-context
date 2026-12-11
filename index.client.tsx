import type { PluginClientContext } from "@getpaseo/plugin/client";
import { sessionContextSource } from "./shared/contracts";

export default function contribute(client: PluginClientContext) {
  const removeSource = client.addAttachmentSource(sessionContextSource);
  return () => {
    removeSource();
  };
}
