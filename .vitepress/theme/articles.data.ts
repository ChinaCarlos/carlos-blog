import { createContentLoader } from "vitepress";

const featured = ["figma-agent-kit", "fund-helper", "rules-skills-agent", "white-screen"];

export default createContentLoader(featured.map(slug => `blog/${slug}.md`), {
  transform(pages) {
    return featured.map(slug => {
      const { frontmatter, url } = pages.find(page => page.url === `/blog/${slug}.html`)!;
      const { title, icon, description } = frontmatter;
      return { title, icon, description, url };
    });
  },
});
