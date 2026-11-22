import type { HandcraftNode } from "@handcraft/lib/types";
import html from "@handcraft/lib/html";
import attr from "@handcraft/lib/attr";
import text from "@handcraft/lib/text";

export default function (
  scriptOrStyles: Array<HandcraftNode | null>,
  game: HandcraftNode,
) {
  return html.html(
    attr.lang("en-US"),
    html.head(
      html.meta(attr.charset("utf-8")),
      html.meta(
        attr.name("viewport"),
        attr.content("width=device-width"),
      ),
      html.title(text("Memory")),
      ...scriptOrStyles,
      html.link(
        attr.href("data:image/x-icon;,"),
        attr.rel("shortcut icon"),
        attr.type("image/x-icon"),
      ),
    ),
    html.body(
      attr.class("page"),
      html.div(attr.class("game"), game),
      html.footer(
        attr.class("dedication"),
        html.p(text("Made with ❤️ for Louise")),
      ),
    ),
  );
}
