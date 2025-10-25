import AboutTabs from "./components/AboutTab";
import Gallery from "./components/Gallery";
import Layout from "./components/Layout";

export default function App() {
  return (
    <Layout>
      <AboutTabs />
      <Gallery />
    </Layout>
  );
}
