import { Prisma, SUBSCRIPTION_PLAN } from "@prisma/client";

export type WorkspaceProps = {
  data: {
    subscription: {
      plan: "FREE" | "PRO";
    } | null;
    workspace: {
      id: string;
      name: string;
      type: "PUBLIC" | "PERSONAL";
    }[];
    members: {
      WorkSpace: {
        id: string;
        name: string;
        type: "PUBLIC" | "PERSONAL";
      };
    }[];
  };
};

export type NotificationProps = {
  status: number;
  data: {
    _count: {
      notification: number;
    };
  };
};

export type FolderProps = {
  status: number;
  data: {
    name: string;
    _count: {
      videos: number;
    };
  };
};

export type VideosProps = {
  status: number;
  data: {
    User: {
      firstname: string | null;
      lastname: string | null;
      image: string | null;
    } | null;
    id: string;
    processing: boolean;
    Folder: {
      id: string;
      name: string;
    } | null;
    createdAt: Date;
    title: string | null;
    source: string;
    projectId: string;
  }[];
};

export type VideoProps = {
  data: {
    User: {
      firstname: string | null;
      lastname: string | null;
      image: string | null;
      clerkId: string;
      trial: boolean;
      subscription: {
        plan: "PRO" | "FREE";
      } | null;
    } | null;
    title: string | null;
    description: string | null;
    source: string;
    views: number;
    createdAt: Date;
    id: string;
    processing: boolean;
    transcript: string | null;
    status: "processing" | "complete" | null;
    suggestedTasks: {
      id: string;
      text: string;
      confidence: number;
      startTime: number;
      endTime: number;
      speaker: string | null;
    }[];
  };
  status: number;
  author: boolean;
};

export type CommentRepliesProps = {
  id: string;
  comment: string;
  createdAt: Date;
  commentId: string | null;
  userId: string | null;
  videoId: string | null;
  User: {
    id: string;
    email: string;
    firstname: string | null;
    lastname: string | null;
    createdAt: Date;
    clerkid: string;
    image: string | null;
    trial: boolean;
    firstView: boolean;
  } | null;
};

export type VideoCommentProps = {
  data: {
    User: {
      id: string;
      email: string;
      firstname: string | null;
      lastname: string | null;
      createdAt: Date;
      clerkid: string;
      image: string | null;
      trial: boolean;
      firstView: boolean;
    } | null;
    reply: CommentRepliesProps[];
    id: string;
    comment: string;
    createdAt: Date;
    commentId: string | null;
    userId: string | null;
    videoId: string | null;
  }[];
};

// Define the type for the User object including the subscription plan
export type UserWithSubscription = Prisma.UserGetPayload<{
  include: {
    subscription: {
      select: {
        plan: true;
      };
    };
  };
}>;

// Define a reusable select object for Video data needed in PreviewVideoPayload
export const prismaVideoSelect = {
  id: true,
  title: true,
  description: true,
  source: true,
  createdAt: true,
  userId: true,
  processing: true,
  views: true,
  summary: true,
  transcript: true,
  keyTopicPhrases: true,
  projectId: true,
  folderId: true,
  // Ensure suggestedTasks is not included here
  aiTasks: {
    // Select only essential fields initially
    select: {
      id: true,
      status: true,
      // title: true,
      // description: true,
      // type: true,
      // priority: true,
      // estimation: true,
      // confidence: true,
      // startTime: true,
      // endTime: true,
      // speaker: true,
    },
    // Remove orderBy as startTime is not selected
    // orderBy: {
    //   startTime: Prisma.SortOrder.asc,
    // },
  },
  User: {
    select: {
      firstname: true,
      lastname: true,
      clerkid: true,
      trial: true,
      analyticsUsage: true,
      subscription: {
        select: {
          plan: true,
        },
      },
    },
  },
  Folder: {
    select: {
      id: true,
      name: true,
    },
  },
  Project: {
    select: {
      id: true,
      name: true,
    },
  },
  // Add other relations if needed by VideoPreview component
};

// Define the payload type based on the select object
export type PreviewVideoPayload = Prisma.VideoGetPayload<{
  select: typeof prismaVideoSelect;
}>;

// Define the response structure for the getPreviewVideo action
export interface VideoResponse {
  status: number;
  data?: PreviewVideoPayload;
  author?: boolean;
  message?: string;
}

// Other types (ensure SuggestedTask is not defined anywhere)

export interface SuggestedTask {
  id: string;
  text: string;
  confidence: number;
  startTime: number;
  endTime?: number;
  speaker?: string | null;
}

export interface Project {
  id: string;
  name: string;
  // Add other project fields as needed
}

export interface Folder {
  id: string;
  name: string;
  // Add other folder fields as needed
}

// Type for AI Task data used in components like AiTools
export interface AiTask {
  id: string;
  title: string;
  description: string;
  estimation: string | null; // Made nullable to match schema
  type: string;
  assignees: Array<{
    // Placeholder for UI
    id: string;
    name: string;
    initials: string;
    avatar?: string;
  }>;
  priority: string;
  status?: string; // Status from AITask model
  confidence?: number | null; // Added from AITask model
  startTime?: number | null; // Added from AITask model
  endTime?: number | null; // Added from AITask model
  speaker?: string | null; // Added from AITask model
}

export * from "./task";
