import { BookOpen, ShieldAlert, Link, ShieldQuestion, ArrowRight } from 'lucide-react';

export default function Learn() {
  const articles = [
    {
      title: 'Understanding Phishing Attacks',
      description: 'Learn the fundamental mechanics of how phishing attacks work and the psychology behind social engineering.',
      icon: ShieldQuestion,
      color: 'text-phishguard-600',
      bg: 'bg-phishguard-100'
    },
    {
      title: 'How to Spot a Phishing Email',
      description: 'Discover the telltale signs of fraudulent emails, from urgent language to mismatched sender addresses.',
      icon: ShieldAlert,
      color: 'text-amber-600',
      bg: 'bg-amber-100'
    },
    {
      title: 'Checking Links Before You Click',
      description: 'A comprehensive guide to safely inspecting URLs and identifying deceptive domains and typosquatting.',
      icon: Link,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      title: 'Common Phishing Techniques',
      description: 'Explore the latest sophisticated techniques used by attackers, including spearfishing and whaling.',
      icon: BookOpen,
      color: 'text-emerald-600',
      bg: 'bg-emerald-100'
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Security Education Center</h1>
        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
          Empower yourself and your organization with knowledge. Understanding the threat landscape is the first line of defense against cyber attacks.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((article, index) => (
          <div key={index} className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md hover:border-phishguard-300 transition-all duration-300 cursor-pointer flex flex-col h-full">
            <div className="p-8 flex-1">
              <div className={`w-14 h-14 rounded-xl ${article.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <article.icon className={`w-7 h-7 ${article.color}`} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-phishguard-600 transition-colors duration-200">
                {article.title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {article.description}
              </p>
            </div>
            <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center mt-auto">
              <span className="text-sm font-medium text-phishguard-600">Read Article</span>
              <ArrowRight className="w-4 h-4 text-phishguard-600 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
