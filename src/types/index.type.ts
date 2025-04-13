import { Prisma } from "@prisma/client";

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

// Define the select object based on getPreviewVideo query
const previewVideoSelect = {
  id: true,
  title: true,
  source: true,
  description: true,
  createdAt: true,
  processing: true,
  transcript: true,
  views: true,
  projectId: true,
  Folder: {
    select: {
      id: true,
      WorkSpace: {
        // Assuming WorkSpace is nested under Folder in Prisma schema
        select: { id: true },
      },
    },
  },
  suggestedTasks: {
    select: {
      id: true,
      text: true,
      confidence: true,
      startTime: true,
      endTime: true,
      speaker: true,
    },
    orderBy: {
      startTime: "asc",
    },
  },
  User: {
    select: {
      firstname: true,
      lastname: true,
      clerkid: true,
      subscription: {
        select: {
          plan: true,
        },
      },
      trial: true,
    },
  },
} satisfies Prisma.VideoSelect;

// Define the payload type based on the select object
export type PreviewVideoPayload = Prisma.VideoGetPayload<{
  select: typeof previewVideoSelect;
}>;

// Define the response wrapper type consistent with getPreviewVideo return
export type VideoResponse = {
  status: number;
  data?: PreviewVideoPayload;
  author?: boolean; // Keep optional author based on VideoPreview usage
};

// Export a SuggestedTask type derived from the payload for potential reuse
export type SuggestedTask = PreviewVideoPayload["suggestedTasks"][number];
