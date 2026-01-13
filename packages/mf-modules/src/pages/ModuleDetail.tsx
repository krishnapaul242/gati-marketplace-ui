import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Star,
  ExternalLink,
  Github,
  BookOpen,
  Package,
  Shield,
  Calendar,
  Users,
  TrendingUp,
  Copy,
  Check,
} from 'lucide-react';
import { mockModules } from '@gati/utils';
import { Button, Badge, Tabs, CodeBlock, Card } from '@gati/ui';

const ModuleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);

  const module = mockModules.find(m => m.id === id);

  if (!module) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-h1 font-bold text-neutral-900 mb-16">Module Not Found</h1>
          <Button onClick={() => navigate('/modules')}>Back to Modules</Button>
        </div>
      </div>
    );
  }

  const handleCopyInstall = () => {
    navigator.clipboard.writeText(`gati install ${module.name}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'readme', label: 'README' },
    { id: 'api', label: 'API Reference' },
    { id: 'changelog', label: 'Changelog' },
    { id: 'dependencies', label: 'Dependencies' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-[1440px] mx-auto px-24 py-32">
        {/* Back Button */}
        <button
          onClick={() => navigate('/modules')}
          className="flex items-center gap-8 text-body-sm text-neutral-600 hover:text-neutral-900 mb-24 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Modules
        </button>

        {/* Header */}
        <div className="bg-white border border-line rounded-card p-32 mb-24">
          <div className="flex items-start justify-between mb-24">
            <div className="flex gap-16">
              <div className="text-h1">{module.icon}</div>
              <div>
                <div className="flex items-center gap-12 mb-8">
                  <h1 className="text-h1 font-bold text-neutral-900">{module.name}</h1>
                  {module.verified && (
                    <Badge variant="success" className="flex items-center gap-4">
                      <Shield size={12} />
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-body text-neutral-600 mb-16">{module.description}</p>
                <div className="flex items-center gap-16 text-body-sm text-neutral-600">
                  <span className="flex items-center gap-4">
                    <Users size={14} />
                    {module.author}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-4">
                    <Package size={14} />
                    v{module.version}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-4">
                    <Calendar size={14} />
                    Updated {new Date(module.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-12">
              <Button variant="primary" className="flex items-center gap-8">
                <Download size={16} />
                Install
              </Button>
              <Button variant="subtle" className="flex items-center gap-8">
                <Star size={16} />
                Star
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-16 pt-24 border-t border-line">
            <div>
              <div className="text-caption text-neutral-600 mb-4">Downloads</div>
              <div className="text-h3 font-semibold text-neutral-900">
                {module.stats.downloads.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-caption text-neutral-600 mb-4">Rating</div>
              <div className="flex items-center gap-8">
                <div className="text-h3 font-semibold text-neutral-900">
                  {module.stats.rating.toFixed(1)}
                </div>
                <Star size={16} className="text-yellow-500 fill-yellow-500" />
              </div>
            </div>
            <div>
              <div className="text-caption text-neutral-600 mb-4">Stars</div>
              <div className="text-h3 font-semibold text-neutral-900">
                {module.stats.stars.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-caption text-neutral-600 mb-4">License</div>
              <div className="text-h3 font-semibold text-neutral-900">{module.license}</div>
            </div>
          </div>

          {/* Install Command */}
          <div className="mt-24 p-16 bg-neutral-50 rounded-md border border-line">
            <div className="flex items-center justify-between">
              <code className="text-body-sm font-mono text-neutral-900">
                gati install {module.name}
              </code>
              <button
                onClick={handleCopyInstall}
                className="p-8 hover:bg-neutral-100 rounded-md transition-colors"
              >
                {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* Tags */}
          <div className="mt-16 flex flex-wrap gap-8">
            {module.tags.map(tag => (
              <Badge key={tag} variant="neutral">
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Content Tabs */}
        <div className="mb-24">
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-3 gap-24">
          {/* Main Content */}
          <div className="col-span-2">
            {activeTab === 'overview' && (
              <Card className="p-32">
                <h2 className="text-h2 font-semibold text-neutral-900 mb-16">Overview</h2>
                <div className="prose prose-neutral max-w-none">
                  <p className="text-body text-neutral-700 mb-16">
                    {module.description}
                  </p>
                  
                  <h3 className="text-h3 font-semibold text-neutral-900 mb-12 mt-24">
                    Key Features
                  </h3>
                  <ul className="space-y-8 text-body text-neutral-700">
                    <li>Production-ready and battle-tested</li>
                    <li>Comprehensive documentation and examples</li>
                    <li>Active community support</li>
                    <li>Regular updates and security patches</li>
                    <li>TypeScript support with full type definitions</li>
                  </ul>

                  <h3 className="text-h3 font-semibold text-neutral-900 mb-12 mt-24">
                    Quick Start
                  </h3>
                  <CodeBlock
                    language="typescript"
                    code={`import { ${module.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')} } from '${module.name}';

// Initialize the module
const instance = new ${module.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('')}({
  // Configuration options
});

// Use the module
await instance.initialize();`}
                  />
                </div>
              </Card>
            )}

            {activeTab === 'readme' && (
              <Card className="p-32">
                <h2 className="text-h2 font-semibold text-neutral-900 mb-16">README</h2>
                <div className="prose prose-neutral max-w-none text-body text-neutral-700">
                  <p className="mb-16">
                    Full README documentation would be displayed here with markdown rendering.
                  </p>
                  <p>
                    This would include installation instructions, usage examples, configuration
                    options, API documentation, and more.
                  </p>
                </div>
              </Card>
            )}

            {activeTab === 'api' && (
              <Card className="p-32">
                <h2 className="text-h2 font-semibold text-neutral-900 mb-16">API Reference</h2>
                <div className="space-y-24">
                  <div>
                    <h3 className="text-h3 font-semibold text-neutral-900 mb-12">Methods</h3>
                    <div className="space-y-12">
                      <div className="p-16 bg-neutral-50 rounded-md border border-line">
                        <code className="text-body-sm font-mono text-neutral-900">
                          initialize(options?: InitOptions): Promise&lt;void&gt;
                        </code>
                        <p className="text-body-sm text-neutral-600 mt-8">
                          Initializes the module with optional configuration
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'changelog' && (
              <Card className="p-32">
                <h2 className="text-h2 font-semibold text-neutral-900 mb-16">Changelog</h2>
                <div className="space-y-24">
                  <div>
                    <div className="flex items-center gap-12 mb-12">
                      <h3 className="text-h3 font-semibold text-neutral-900">v{module.version}</h3>
                      <Badge variant="success">Latest</Badge>
                    </div>
                    <p className="text-body-sm text-neutral-600 mb-12">
                      {new Date(module.updatedAt).toLocaleDateString()}
                    </p>
                    <ul className="space-y-8 text-body text-neutral-700">
                      <li>• Added new features and improvements</li>
                      <li>• Fixed critical bugs</li>
                      <li>• Updated dependencies</li>
                    </ul>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'dependencies' && (
              <Card className="p-32">
                <h2 className="text-h2 font-semibold text-neutral-900 mb-16">Dependencies</h2>
                <div className="space-y-12">
                  {module.dependencies.map(dep => (
                    <div
                      key={dep}
                      className="flex items-center justify-between p-12 bg-neutral-50 rounded-md border border-line"
                    >
                      <span className="text-body-sm font-mono text-neutral-900">{dep}</span>
                      <ExternalLink size={14} className="text-neutral-600" />
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-24">
            {/* Links */}
            <Card className="p-24">
              <h3 className="text-h3 font-semibold text-neutral-900 mb-16">Resources</h3>
              <div className="space-y-12">
                <a
                  href={module.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-12 text-body-sm text-neutral-700 hover:text-gati-primary transition-colors"
                >
                  <Github size={16} />
                  Repository
                  <ExternalLink size={12} className="ml-auto" />
                </a>
                <a
                  href={module.documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-12 text-body-sm text-neutral-700 hover:text-gati-primary transition-colors"
                >
                  <BookOpen size={16} />
                  Documentation
                  <ExternalLink size={12} className="ml-auto" />
                </a>
              </div>
            </Card>

            {/* Category */}
            <Card className="p-24">
              <h3 className="text-h3 font-semibold text-neutral-900 mb-16">Category</h3>
              <Badge variant="primary">{module.category}</Badge>
            </Card>

            {/* Maintainers */}
            <Card className="p-24">
              <h3 className="text-h3 font-semibold text-neutral-900 mb-16">Maintainers</h3>
              <div className="flex items-center gap-12">
                <div className="w-32 h-32 bg-gati-primary rounded-full flex items-center justify-center text-white text-body-sm font-semibold">
                  {module.author.charAt(0)}
                </div>
                <div>
                  <div className="text-body-sm font-medium text-neutral-900">
                    {module.author}
                  </div>
                  <div className="text-caption text-neutral-600">Maintainer</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetail;
