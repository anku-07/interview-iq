import InterviewRoomUI from "@/components/InterviewRoomComponents/InterviewRoomUI";
import { INTERVIEW_ID_COOKIE, ROUTES } from "@/constants/routes";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React, { Suspense } from "react";

const InterviewRoomLoader = async () => {
  const cookieStore = await cookies();
  const interviewId = cookieStore.get(INTERVIEW_ID_COOKIE)?.value;

  if (!interviewId) {
    redirect(ROUTES.interview_setup);
  }

  return <InterviewRoomUI interviewId={interviewId} />;
};

const InterviewRoom = () => {
  return (
    <Suspense fallback={null}>
      <InterviewRoomLoader />
    </Suspense>
  );
};

export default InterviewRoom;
