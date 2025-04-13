import { NextRequest, NextResponse } from "next/server";
import {
  TranscribeClient,
  GetTranscriptionJobCommand,
  TranscriptionJobStatus,
} from "@aws-sdk/client-transcribe";

interface TranscriptionJobResult {
  jobName: string;
  jobStatus: string;
  creationTime?: Date;
  completionTime?: Date;
  languageCode?: string;
  mediaFormat?: string;
  failureReason?: string;
  transcriptUri?: string;
}

// Initialize the Transcribe client
// Ensure your environment variables (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, BUCKET_REGION)
// are available in this Next.js environment as well.
const transcribeClient = new TranscribeClient({
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY!,
    secretAccessKey: process.env.AWS_SECRET_KEY!,
  },
  region: process.env.BUCKET_REGION || process.env.AWS_REGION, // Use BUCKET_REGION or standard AWS_REGION
});

export async function GET(
  req: NextRequest, // req is not used here but required by Next.js convention
  { params }: { params: { jobName: string } }
) {
  const jobName = params.jobName;

  if (!jobName) {
    return createErrorResponse("Transcription job name is required.", 400);
  }

  console.log(`[API /transcribe/status] Checking status for job: ${jobName}`);

  try {
    const jobDetails = await getTranscriptionJobStatus(jobName);
    return NextResponse.json(jobDetails);
  } catch (error: any) {
    console.error(
      `🔴 [API /transcribe/status] Error getting status for job ${jobName}:`,
      error
    );

    return createErrorResponse(
      `Failed to get transcription job status: ${error.message}`,
      error.name === "ResourceNotFoundException" ? 404 : 500
    );
  }
}

/**
 * Retrieves the status of a transcription job from AWS
 */
async function getTranscriptionJobStatus(
  jobName: string
): Promise<TranscriptionJobResult> {
  const command = new GetTranscriptionJobCommand({
    TranscriptionJobName: jobName,
  });

  const response = await transcribeClient.send(command);
  const job = response.TranscriptionJob;

  if (!job) {
    throw new Error("Transcription job not found");
  }

  console.log(
    `[API /transcribe/status] Status for job ${jobName}: ${job.TranscriptionJobStatus}`
  );

  return {
    jobName: job.TranscriptionJobName || jobName,
    jobStatus: job.TranscriptionJobStatus || "UNKNOWN",
    creationTime: job.CreationTime,
    completionTime: job.CompletionTime,
    languageCode: job.LanguageCode,
    mediaFormat: job.MediaFormat,
    failureReason: job.FailureReason,
    transcriptUri: job.Transcript?.TranscriptFileUri,
  };
}

/**
 * Creates a standardized error response
 */
function createErrorResponse(
  message: string,
  statusCode: number
): NextResponse {
  return NextResponse.json({ error: message }, { status: statusCode });
}
