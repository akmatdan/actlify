import React, { useState } from "react";
import Modal from "../modal";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import EditVideoForm from "@/components/forms/edit-video";

type Props = { title: string; description: string; videoId: string };

const EditVideo = ({ description, title, videoId }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSuccess = () => {
    setIsOpen(false);
  };

  return (
    <Modal
      title="Edit video details"
      description="You can update your video details here!"
      trigger={
        <Button
          variant={"ghost"}
          size={"sm"}
          className="h-10 w-10 text-[#9D9D9D] hover:bg-muted/50 p-0"
          title="Edit Details"
        >
          <Edit className="h-5 w-5" />
        </Button>
      }
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <EditVideoForm
        videoId={videoId}
        title={title}
        description={description}
        onSuccess={handleSuccess}
      />
    </Modal>
  );
};

export default EditVideo;
