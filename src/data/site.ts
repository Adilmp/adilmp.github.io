export const site = {
  name: 'Adil Pervez',
  fullName: 'Adil Muhammad Pervez',
  role: 'AI Engineer',
  location: 'Karachi, Pakistan',
  url: 'https://adilmp.github.io',
  title: 'Adil Pervez | AI Engineer in Karachi',
  description:
    'I build AI agents for Urdu, Arabic and English speakers and run Bao Jobs solo. Explore my work in multilingual SQL, retrieval, voice, vision and AI evaluation.',
  pitch: 'I build AI products end to end: LLM apps, RAG, agents, voice and vision. I take them to production and test them with automated evals.',
  github: 'https://github.com/Adilmp',
  email: 'adilmp14@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adil-muhammad-pervez',
  cv: '/adil-pervez-cv.pdf',
  cvFilename: 'Adil_Pervez_CV_AI_Engineer.pdf',
  yearsInAI: '2 years',
  experience: [
    {
      org: 'Turing',
      title: 'AI Evaluation Engineer · Contract',
      when: 'Mar 2026 – Jun 2026',
      detail: 'I compared model responses against rubrics to produce preference data for Google’s RLHF project.',
    },
    {
      org: 'CNTXT AI',
      title: 'AI Data Quality Engineer',
      when: 'Jun 2024 – Jan 2026',
      detail: 'I reviewed text, image and video training data and checked medical and legal answers for hallucinations.',
    },
  ],
  education: {
    school: 'FAST-NUCES',
    degree: 'BS Computer Science',
    when: 'Sep 2020 – Jun 2024',
  },
  about: [
    'I’m Adil, an AI engineer in Karachi. I build AI agents for Urdu, Arabic and English speakers. I also run Bao Jobs solo.',
    'I spent two years in AI evaluation at Turing and CNTXT AI. I compared model responses for Google’s RLHF project and reviewed multimodal datasets and medical and legal answers for hallucinations.',
    'I work with Python, FastAPI, PostgreSQL, PyTorch and LangGraph. I build and test retrieval systems, multilingual SQL agents, speech tools and video classifiers.',
  ],
} as const;
