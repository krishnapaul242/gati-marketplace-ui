import React from 'react';
import type { Agent } from '@gati/types';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Download, Star, Play } from 'lucide-react';
import { cn } from '@gati/utils';

export interface AgentCardProps {
  agent: Agent;
  onClick?: () => void;
  className?: string;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent, onClick, className }) => {
  return (
    <Card
      hover
      clickable={!!onClick}
      onClick={onClick}
      className={cn('group', className)}
    >
      <div className="flex items-start gap-16">
        <div className="text-4xl">{agent.icon || '🤖'}</div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-12 mb-8">
            <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-gati-primary transition-colors">
              {agent.name}
            </h3>
          </div>
          
          <p className="text-caption text-neutral-600 mb-8">
            by {agent.author} • v{agent.version}
          </p>
          
          <p className="text-body-sm text-neutral-900 mb-12 line-clamp-2">
            {agent.description}
          </p>
          
          {/* Actions & Triggers */}
          <div className="mb-12 text-caption text-neutral-600">
            <div className="flex items-center gap-4 mb-4">
              <Play size={14} />
              <span>{agent.actions.length} actions</span>
            </div>
            <div className="flex items-center gap-4">
              <span>⚡</span>
              <span>{agent.triggers.length} triggers</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-8 mb-12">
            {agent.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center gap-24 text-caption text-neutral-600">
            <div className="flex items-center gap-4">
              <Download size={14} />
              <span>{agent.downloads.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-4">
              <Star size={14} fill="currentColor" />
              <span>{agent.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
