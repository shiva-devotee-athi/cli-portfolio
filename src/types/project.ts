export interface Pagination {
    hasPrev: boolean;
    hasNext: boolean;
}

export interface Project {
    sourceCode?: string;
    _id: string;
    title: string;
    shortDescription: string;
}
