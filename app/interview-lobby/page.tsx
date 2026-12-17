import InterviewLobbyUI from "@/components/InterviewLobbyComponents/InterviewLobbyUI";
import { INTERVIEW_ID_COOKIE, ROUTES } from "@/constants/routes";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";

const InterviewLobbyLoader = async () => {
  const cookieStore = await cookies();
  const interviewId = cookieStore.get(INTERVIEW_ID_COOKIE)?.value;

  if (!interviewId) {
    redirect(ROUTES.interview_setup);
  }
  return <InterviewLobbyUI interviewId={interviewId} />;
};

const InterviewLobby = () => {
  return (
    <Suspense fallback={null}>
      <InterviewLobbyLoader />
    </Suspense>
  );
};

export default InterviewLobby;
