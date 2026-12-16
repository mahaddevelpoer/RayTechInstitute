import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { UniversityDirectory } from "./UniversityDirectory";
export const metadata = {
  title: "IUB undergraduate and masters programmes | RayTech Institute",
  robots: { index: false, follow: true },
};
export default function UniversityPage() {
  return (
    <div className="academic-page">
      <Header />
      <main id="main-content" className="page-main rt-study">
        <UniversityDirectory />
      </main>
      <Footer />
    </div>
  );
}
