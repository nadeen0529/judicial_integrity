
interface PortalConfig {
  readonly portalTitle: string;
  version: string;
  totalModules: number;
}

const config: PortalConfig = {
  portalTitle: "Judicial Integrity Civic Portal",
  version: "1.0.0",
  totalModules: 15
};

function initNavigation(): void {
  const currentPath: string = window.location.pathname.split("/").pop() || "index.html";
  const navLinks: NodeListOf<HTMLAnchorElement> = document.querySelectorAll("nav a");

  navLinks.forEach((link: HTMLAnchorElement): void => {
    const href: string | null = link.getAttribute("href");
    if (href !== null && href === currentPath) {
      link.classList.add("text-yellow-400", "font-bold");
    }
  });
}

document.addEventListener("DOMContentLoaded", (): void => {
  console.log(`[TypeScript] ${config.portalTitle} initialized with ${config.totalModules} modules.`);
  initNavigation();

  const actionBtn: HTMLElement | null = document.getElementById("actionBtn");
  if (actionBtn !== null) {
    actionBtn.addEventListener("click", (event: MouseEvent): void => {
      event.preventDefault();
      alert(" اهلا بككك تم استلام تفاعلك بنجاح في بوابة النزاهة القضائية!");
    });
  }
});


ألصقيه في ملف **`script.ts`** على GitHub، وإذا احتجتِ كود الـ JavaScript الأول لملف `script.js` خبريني! 🚀
