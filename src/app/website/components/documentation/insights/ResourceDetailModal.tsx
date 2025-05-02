import React from "react";
import { X } from "lucide-react";

interface ResourceDetailModalProps {
  resource: {
    type: string;
    title: string;
    description: string;
    icon: React.ReactNode; // Keep the icon for visual context
  } | null;
  onClose: () => void;
}

const ResourceDetailModal: React.FC<ResourceDetailModalProps> = ({
  resource,
  onClose,
}) => {
  if (!resource) return null;

  // Basic styling for backdrop and modal content
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4"
      onClick={onClose} // Close when clicking the backdrop
    >
      <div
        className="bg-[#1a1a1a] p-6 md:p-8 rounded-lg border border-neutral-700 max-w-2xl w-full relative text-white shadow-xl"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-neutral-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          {resource.icon}
          <span
            className={`text-sm font-medium ${
              resource.type === "Case Study"
                ? "text-blue-400"
                : resource.type === "Guide"
                ? "text-green-400"
                : "text-purple-400"
            }`}
          >
            {resource.type}
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          {resource.title}
        </h2>

        <p className="text-neutral-300 leading-relaxed mb-6">
          {resource.description}
        </p>

        {/* Detailed content based on type */}
        <div className="prose prose-invert prose-sm md:prose-base max-w-none text-neutral-300 space-y-4">
          {resource.type === "Article" && (
            <>
              <p>
                Meetings are essential for collaboration, but inefficiency is
                rampant. Hours are lost deciphering notes, chasing action items,
                and recalling key decisions. Traditional methods often lead to
                miscommunication and stalled projects. How can teams break this
                cycle?
              </p>
              <p>
                Artificial intelligence offers a powerful solution. Modern AI
                can accurately transcribe conversations, distill hours of
                discussion into concise summaries, and automatically identify
                commitments and tasks. This frees up teams to focus on the
                conversation itself, confident that the important details are
                captured and actionable. Actlify leverages this technology to
                turn meeting chaos into structured outcomes.
              </p>
              <h4 className="font-semibold text-neutral-100">Key Takeaways</h4>
              <ul>
                <li>
                  Inefficient meetings cost significant time and hinder project
                  momentum.
                </li>
                <li>
                  AI-powered tools can automate transcription, summarization,
                  and action item detection.
                </li>
                <li>
                  Leveraging AI allows teams to focus on collaboration, not just
                  note-taking.
                </li>
              </ul>
            </>
          )}

          {resource.type === "Case Study" && (
            <>
              <h4 className="font-semibold text-neutral-100">The Challenge</h4>
              <p>
                {resource.title.split(" ")[0]} {resource.title.split(" ")[1]}{" "}
                struggled with information loss from frequent cross-functional
                meetings. Action items were often missed, leading to delays in
                project milestones and frustration among team members. Manually
                summarizing calls and tracking tasks consumed valuable hours
                each week.
              </p>
              <h4 className="font-semibold text-neutral-100">The Solution</h4>
              <p>
                Actlify was introduced to provide automatic transcription and
                AI-generated summaries for all key meetings. The platform's
                ability to identify and suggest action items, along with
                seamless integration into their existing project management
                tools (Jira/Linear), allowed for immediate task delegation and
                visibility.
              </p>
              <h4 className="font-semibold text-neutral-100">The Results</h4>
              <p>
                Within three months, {resource.title.split(" ")[0]}{" "}
                {resource.title.split(" ")[1]} saw a
                {resource.title.includes("30%")
                  ? " 30% reduction"
                  : " significant decrease"}{" "}
                in time spent on post-meeting admin. Task tracking improved,
                leading to fewer missed deadlines. Team leads reported enhanced
                clarity on project status and better accountability, fostering a
                more productive remote environment.
              </p>
            </>
          )}

          {resource.type === "Guide" && (
            <>
              <p>
                Unlock Actlify's full potential with these essential first
                steps:
              </p>
              <ol>
                <li>
                  <strong>Connecting Your Calendar:</strong> Go to Settings{" "}
                  {">"} Integrations. Authenticate your Google or Outlook
                  account to allow Actlify to identify and prepare for your
                  scheduled meetings.
                </li>
                <li>
                  <strong>Recording Your First Meeting:</strong> For Zoom/Meet
                  calls, ensure the Actlify companion app is running or the bot
                  has been invited. Alternatively, upload audio/video files
                  directly to your dashboard via the 'Upload' button.
                </li>
                <li>
                  <strong>Reviewing Summaries & Actions:</strong> Once
                  processing is complete (usually minutes after the meeting),
                  navigate to the meeting's page. Review the AI-generated
                  summary for key points and check the 'Action Items' tab. Edit
                  or add tasks as needed.
                </li>
                <li>
                  <strong>Syncing Tasks:</strong> Select the action items you
                  want to export. Click 'Sync Tasks' and choose your destination
                  (Jira, Linear, etc.). Map users and projects as prompted to
                  ensure tasks land in the right place.
                </li>
              </ol>
              <p>
                Explore our Help Center for advanced features like custom
                vocabulary and analytics.
              </p>
            </>
          )}
        </div>

        <div className="mt-8 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-md text-sm font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourceDetailModal;
