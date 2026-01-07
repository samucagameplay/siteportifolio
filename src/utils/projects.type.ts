

export interface ProjectProps {
  object: {
    slug: string;
    title: string;
    type: string;
    metadata: {
      projects: ProjectItem[]
    };
  };
}

export interface ProjectItem {
    image_project: {
    url: string
    imgix_url: string
  }
  title_project: string
  description_project: string
}