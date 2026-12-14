
interface ProjectInfo {
  readonly title: string;
  moduleCount: number;
}

const portalInfo: ProjectInfo = {
  title: "بوابة النزاهة القضائية",
  moduleCount: 15
};

function setupInteractiveTitle(): void {
  const mainHeading = document.querySelector("h1") as HTMLElement | null;

  if (mainHeading !== null) {
    mainHeading.style.cursor = "pointer";
    
    mainHeading.addEventListener("click", (): void => {
      mainHeading.textContent = "مرحباً بك في " + portalInfo.title;
      mainHeading.style.color = "#fbbf24";
      alert("تم الضغط على العنوان وتغيير نصه ولونه بنجاح!");
    });
  }
}

document.addEventListener("DOMContentLoaded", (): void => {
  console.log("تم تشغيل TypeScript لـ " + portalInfo.title);
  setupInteractiveTitle();
});
