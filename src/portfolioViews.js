// Set featuredProjectId to any id in components/Portfolio/projects.js.
// Set it to null to show the introduction without a featured card.
export const portfolioViews = {
  home: {
    label: "Home",
    href: "/",
    featuredProjectId: "the-wake-event",
    headline: "I build for the web",
    emphasis: "and make games.",
    intro: "I’m a full-stack developer and indie game creator working across WordPress, React, .NET, and Unity.",
    galleryTitle: "Projects",
    galleryDescription: "Commercial games, client sites, and web apps.",
  },
  web: {
    label: "Web Development",
    href: "/?work=web",
    featuredProjectId: "worldtech-it",
    headline: "I build full-stack",
    emphasis: "web experiences.",
    intro: "I bring 4+ years of professional web development experience to WordPress sites, publishing automation, and full-stack applications.",
    galleryTitle: "Web projects",
    galleryDescription: "Published plugins, client websites, and full-stack applications.",
    categories: ["wordpress", "react", "dotnet", "misc"],
  },
  games: {
    label: "Game Development",
    href: "/?work=games",
    featuredProjectId: "the-wake-event",
    headline: "I make games",
    emphasis: "with stories to tell.",
    intro: "I build narrative games and gameplay prototypes in Unity and Unreal Engine through Lickbeans Interactive.",
    galleryTitle: "Game projects",
    galleryDescription: "Released games, jam entries, and gameplay prototypes.",
    categories: ["gamedev"],
  },
};

export function getPortfolioView(search) {
  const key = new URLSearchParams(search).get("work");
  return key === "web" || key === "games" ? portfolioViews[key] : portfolioViews.home;
}
