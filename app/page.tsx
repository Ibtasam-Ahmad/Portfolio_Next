import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Departments from '@/components/Departments';
import Services from '@/components/Services';
import Approach from '@/components/Approach';
import Certified from '@/components/Certified';
import About from '@/components/About';
import Physics from '@/components/Physics';
import Experience from '@/components/Experience';
import Testimonials from '@/components/Testimonials';
import Resume from '@/components/Resume';
import Publications from '@/components/Publications';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';

/* Order follows a buyer's questions: what have you done, what can you do for
   me, how do you work, who are you, who vouches for you, how do we start. */
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Certified />
        <Projects />
        <Departments />
        <Services />
        <Approach />
        <About />
        <Physics />
        <Blog />
        <Experience />
        <Testimonials />
        <Resume />
        <Publications />
        <Contact />
      </main>
    </>
  );
}
