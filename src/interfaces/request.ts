export interface contactMap {
  fullname: string;
  email: string;
  message: string;
  turnstileToken: string;
}

export interface contactInsertMap {
  messageid: string;
}

export interface contactResponseMap {
  success: boolean;
  message: string;
  data: {
    contact: contactMap[];
  };
  error: string;
}

export interface contactInsertResponseMap {
  success: boolean;
  message: string;
  data: {
    contact: contactInsertMap[];
  };
  error: string;
}

export interface experienceMap {
  year: string;
  position: string;
  company: string;
  companyUrl: string;
  description: string;
  subdescription: string;
  skills: string[];
}

export interface experienceListMap {
  year: string;
  position: string;
  company: string;
  joblist: string[];
}

export interface experienceResponseMap {
  success: boolean;
  message: string;
  data: {
    experience: experienceMap[];
  };
  error: string;
}

export interface experienceListResponseMap {
  success: boolean;
  message: string;
  data: {
    experienceList: experienceListMap[];
  };
  error: string;
}

export interface projectMap {
  name: string;
  description: string;
  techstack: string[];
  link: string;
  source: string;
  icons: string;
}

export interface projectResponseMap {
  success: boolean;
  message: string;
  data: {
    project: projectMap[];
  };
  error: string;
}
