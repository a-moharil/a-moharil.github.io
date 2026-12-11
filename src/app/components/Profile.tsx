import { NamedText } from "./Brands";
import shelf from "../../content/reading-shelf.html?raw";
import "./profile.css";

export const profile = "https://www.jads.nl/researcher/ambarish-moharil/";

function About() {
  return (
    <article className="landing author-about">
      <p className="rubric">About</p>
      <h1>Ambarish Moharil</h1>
      <p className="author-intro">I like to philosophise. Sometimes that means sitting with a sentence for years. Sometimes it means running the same network twice to see whether I have asked the right question.</p>
      <div className="author-essay">
        <h2>What belongs to the thing itself?</h2>
        <div>
          <p>There is an image I associate with Alan Watts that has stayed with me. A flower blossoms. A tree, in its own way, “trees”. I like what happens to a noun when you allow it to become a verb. The tree I picture is suddenly growing, branching, drawing water. I begin to wonder how much I miss about a thing when I give it a name and leave it at that.</p>
          <p><NamedText text="In my doctoral work at the Jheronimus Academy of Data Science, the thing I keep coming back to is a trained neural network. Take a hidden unit in a bias-free ReLU network. I can multiply all its incoming weights by ten and divide all its outgoing weights by ten. Every input still produces the same output. If my explanation changes when I do that, what was I explaining? Following a signal along a complete path gives me something that can survive this particular change of description. Asking which paths matter for a particular input takes me a step closer to what the network actually does." /></p>
          <p>I am still working out how far this idea of intrinsic behaviour can go. The gap between sensing that a system has an organisation of its own and finding a way to test it is where much of my research happens.</p>
          <a href="/work/path-flow/">Read the path-flow research</a>
        </div>
      </div>
      <div className="author-essay">
        <h2>Thinking across disciplines</h2>
        <div>
          <p>I read past the boundaries of my own field because questions often lead me there. A mathematician asking what a proof establishes and a psychologist asking how we come to recognise an emotion use very different tools. Both make me stop over a word I use every day in my work: understanding. What would count as having understood something in either case?</p>
          <p>I want to keep those differences in view while letting an idea travel. A description from biology can suggest a question about a network. Then I owe that question a definition, a measurement and the possibility that the resemblance will disappear on inspection. What matters to me is what an idea allows us to see, and what grounds we have for believing it.</p>
        </div>
      </div>
      <div className="author-reading" dangerouslySetInnerHTML={{ __html: shelf }} />
      <a className="cta" href="/cv/">View academic CV</a>
    </article>
  );
}

const education = [
  ["2023–present", "PhD in Computer Science", "Tilburg University and Jheronimus Academy of Data Science. Explainable artificial intelligence, in collaboration with Deloitte. Supervisors: Willem-Jan van den Heuvel and Damian A. Tamburri."],
  ["2021–2023", "MSc in Computer Science and Engineering", "Eindhoven University of Technology. Software and Analytics specialisation. Thesis on automated synthesis of multimodal machine-learning pipelines, supervised by Joaquin Vanschoren."],
  ["2017–2021", "BTech in Instrumentation and Control Engineering", "Vishwakarma Institute of Technology, Pune. Thesis on detecting ambiguity within a single domain using contextual language models, supervised by Arpit Sharma at IISER Bhopal."],
];

function AcademicCV() {
  return (
    <article className="landing author-cv">
      <p className="rubric">Ir. Ambarish Moharil · December 2026</p>
      <h1>Academic CV</h1>
      <p className="lead"><NamedText text="Doctoral researcher in explainable artificial intelligence at the Jheronimus Academy of Data Science, based in Eindhoven, Netherlands." /></p>
      <div className="cv-links">
        <a className="enter" href="/cv/Ambarish-Moharil-CV.pdf" download>Download the full CV (PDF)</a>
        <a href={profile}><NamedText text="JADS profile" /></a>
        <a href="https://github.com/a-moharil">GitHub</a>
      </div>
      <section className="cv-section">
        <h2>Education</h2>
        <dl className="cv-history">{education.map(([dates, qualification, detail]) => (
          <div key={qualification}><dt>{dates}</dt><dd><h3>{qualification}</h3><p><NamedText text={detail} /></p></dd></div>
        ))}</dl>
      </section>
      <section className="cv-section">
        <h2>Research</h2>
        <div className="cv-items">
          <div><h3>Path flow and intrinsic explainability</h3><p><NamedText text="Developed a probability measure on complete computational paths and investigated how their organisation changes during training across architectures, environments and optimisers. A journal manuscript presenting structural, input-conditional and interventional results was submitted to the ECML PKDD 2027 Journal Track in November 2026." /></p><a href="/work/path-flow/">Manuscript record</a></div>
          <div><h3>Hyperbolic geometry of training</h3><p>Represented sequences of network checkpoints in hyperbolic space to study the evolution of network parameters during training. Presented in <i>Temporal Geometry of Deep Networks</i><NamedText text=", ICLR 2026." /></p><a href="/work/temporal-geometry/">Conference paper</a></div>
          <div><h3>Efficient AutoML for multimodal data</h3><p>Paired pretrained transformers with downstream estimators and used Bayesian optimisation to search the resulting pipeline space. The study evaluated 23 multimodal datasets and appeared in <i>Machine Learning</i> in 2024.</p><a href="/work/automl/">Journal article</a></div>
          <div><h3>Language and software engineering</h3><p><NamedText text="Research associate at IISER Bhopal from July 2020 to October 2022. Developed TABASCO with Arpit Sharma to group occurrences of a term by their meaning in context." /></p><a href="/work/tabasco/">Toolkit and software paper</a></div>
        </div>
      </section>
      <section className="cv-section">
        <h2>Selected statistical and economic studies</h2>
        <ul className="cv-studies">
          <li><a href="/work/automation-demand/">Human-in-the-Loop Automation and the Demand Externality</a><p>Independent economic model of labour displacement and aggregate demand, 2026.</p></li>
          <li><a href="/work/asfbot/">Between JIRA and GitHub</a><p><NamedText text="Collaborative empirical study of human commenting around the introduction of ASFBot, published at MSR 2022." /></p></li>
          <li><a href="/work/national-assemblies/">How Large Should National Assemblies Be?</a><p>Independent quantitative study of population, literacy and parliamentary representation, December 2026.</p></li>
        </ul>
      </section>
      <section className="cv-section">
        <h2>Teaching and academic service</h2>
        <div className="cv-items">
          <div><h3>Teaching assistant, 2024–2025</h3><p>Designed and delivered the laboratory assignments for Real-Life Machine Learning. Taught geometric deep learning and temporal models in Deep Learning, and led laboratory assignments and lectures in Introduction to Machine Learning.</p></div>
          <div><h3>Peer review</h3><p><NamedText text="Reviewer for the ICLR 2025 and 2026 main conference tracks, the NeurIPS 2026 position paper track and IEEE Transactions journals." /></p></div>
        </div>
      </section>
    </article>
  );
}

export function Profile({ page }: { page: string }) {
  if (page === "about") return <About />;
  if (page === "cv") return <AcademicCV />;
  return (
    <article className="landing">
      <p className="rubric">Ir. Ambarish Moharil</p>
      <h1>Correspondence</h1>
      <div className="profile-body">
        <p>For correspondence about a paper, dataset, model or collaboration, please include the relevant work and the question you would like to examine.</p>
        <h2>Academic email</h2>
        <a href="mailto:a.moharil@tue.nl">a.moharil@tue.nl</a>
        <h2>Research profile</h2>
        <a href={profile}><NamedText text="Safeguard Lab · JADS" /></a>
      </div>
    </article>
  );
}
