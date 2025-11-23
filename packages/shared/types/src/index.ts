// Core entity types
export interface Module {
    id: string;
    name: string;
    description: string;
    author: string;
    version: string;
    downloads: number;
    rating: number;
    tags: string[];
    category: string;
    runtime: string;
    license: string;
    verified: boolean;
    price?: number;
    icon?: string;
    readme?: string;
    api?: string;
    contracts?: string;
    configSchema?: Record<string, any>;
    versions?: string[];
    reviews?: Review[];
    relatedModules?: string[];
}

export interface Plugin {
    id: string;
    name: string;
    description: string;
    author: string;
    version: string;
    downloads: number;
    rating: number;
    tags: string[];
    category: string;
    integrationStatus?: 'connected' | 'disconnected' | 'error';
    setupSteps?: string[];
    icon?: string;
}

export interface Model {
    id: string;
    name: string;
    description: string;
    author: string;
    version: string;
    downloads: number;
    rating: number;
    tags: string[];
    category: string;
    type: 'local' | 'remote';
    performance?: {
        accuracy?: number;
        latency?: number;
        throughput?: number;
    };
    pricing?: {
        perRequest?: number;
        perMonth?: number;
    };
    icon?: string;
}

export interface Agent {
    id: string;
    name: string;
    description: string;
    author: string;
    version: string;
    downloads: number;
    rating: number;
    tags: string[];
    category: string;
    actions: string[];
    triggers: string[];
    playbook?: string;
    icon?: string;
}

export interface Template {
    id: string;
    name: string;
    description: string;
    author: string;
    version: string;
    downloads: number;
    rating: number;
    tags: string[];
    category: string;
    techStack: string[];
    requiredModules: string[];
    preview?: string;
    fileTree?: FileTreeNode[];
    icon?: string;
}

export interface Assistant {
    id: string;
    name: string;
    description: string;
    author: string;
    version: string;
    downloads: number;
    rating: number;
    tags: string[];
    category: string;
    tools: string[];
    permissions: string[];
    examplePrompts: string[];
    icon?: string;
}

export interface Review {
    id: string;
    author: string;
    rating: number;
    comment: string;
    date: string;
}

export interface FileTreeNode {
    name: string;
    type: 'file' | 'directory';
    children?: FileTreeNode[];
}

// Insights types
export interface ModuleInsight {
    moduleId: string;
    moduleName: string;
    usageStats: {
        dailyInstalls: number[];
        totalInstalls: number;
        activeUsers: number;
    };
    stabilityIndex: number;
    versionPopularity: Record<string, number>;
    changelogActivity: {
        date: string;
        changes: number;
    }[];
}

export interface EcosystemInsight {
    trending: Array<{ id: string; name: string; growth: number }>;
    fastestGrowing: Array<{ id: string; name: string; growthRate: number }>;
    categoryStats: Record<string, number>;
    updateFeed: Array<{
        id: string;
        name: string;
        type: 'module' | 'plugin' | 'model' | 'agent';
        update: string;
        date: string;
    }>;
}

// Dashboard types
export interface DashboardWidget {
    id: string;
    type: 'modules' | 'logs' | 'agents' | 'workflows' | 'errors';
    title: string;
    data: any;
}

export interface LogEntry {
    id: string;
    timestamp: string;
    level: 'info' | 'warn' | 'error' | 'debug';
    message: string;
    source: string;
    metadata?: Record<string, any>;
}

export interface WorkflowRun {
    id: string;
    workflowId: string;
    workflowName: string;
    status: 'running' | 'completed' | 'failed' | 'pending';
    startTime: string;
    endTime?: string;
    duration?: number;
}

// Filter types
export interface FilterOptions {
    categories?: string[];
    runtimes?: string[];
    licenses?: string[];
    priceRange?: [number, number];
    verifiedOnly?: boolean;
    tags?: string[];
}

export type SortOption = 'trending' | 'popular' | 'newest' | 'rating' | 'downloads';
