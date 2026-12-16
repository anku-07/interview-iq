"use client";

import AuthWrapper from "@/components/AuthWrapper/AuthWrapper";
import CommonUpload from "@/components/CommonUploadComponent/CommonUpload";
import { ROUTES } from "@/constants/routes";
import { useInterviewSetup } from "@/hooks/useInterviewSetup";
import InputFieldCommon from "@/ui/CommonInput/CommonInput";
import CustomSelect from "@/ui/CustomSelect/CustomSelect";
import { Grid, Typography, MenuItem, Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import toast from "react-hot-toast";

const InterviewSetup = () => {
  const router = useRouter();

  const { mutate, isPending, isError, data, isSuccess } = useInterviewSetup();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interviewDuration, setInterviewDuration] = useState<number>(10);
  const [resume, setResume] = useState<File | null>(null);

  const handleStartInterview = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPending) return;

    if (!name.trim() || !email.trim() || !resume) {
      toast.error("Please fill all required fields");
      return;
    }
    mutate(
      {
        name: name.trim(),
        email: email.trim(),
        duration: interviewDuration,
        resume: resume,
      },
      {
        onSuccess: (response) => {
          toast.success(response.message || "Interview session created");
          router.push(ROUTES.interview_room);
        },
        onError: () => {
          toast.error("Failed to create interview session");
        },
      },
    );
  };

  return (
    <AuthWrapper>
      <form onSubmit={handleStartInterview} className="contentBox">
        <Grid container spacing={{ md: 3, xs: 2 }}>
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" className="labelTxt">
              Name
            </Typography>
            <InputFieldCommon
              placeholder="Enter Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" className="labelTxt">
              Email
            </Typography>
            <InputFieldCommon
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography
              id="interview-duration-label"
              variant="body1"
              className="labelTxt"
            >
              Interview Duration
            </Typography>
            <CustomSelect
              labelId="interview-duration-label"
              defaultValue={10}
              value={interviewDuration}
              onChange={(e) => setInterviewDuration(Number(e.target.value))}
            >
              <MenuItem value={5}>5 Min</MenuItem>
              <MenuItem value={10}>10 Min</MenuItem>
              <MenuItem value={15}>15 Min</MenuItem>
              <MenuItem value={20}>20 Min</MenuItem>
              <MenuItem value={30}>30 Min</MenuItem>
            </CustomSelect>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography variant="body1" className="labelTxt">
              Upload Your CV
            </Typography>
            <CommonUpload
              id="resume-upload"
              name="resume"
              value={resume}
              onChange={setResume}
              accept=".pdf,.doc,.docx"
              maxSizeMB={5}
              title="Drag & drop your CV here, or"
              browseText="browse"
              subtitle="Supports PDF, DOC, DOCX (Max 5MB)"
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Button type="submit" loading={isPending} disabled={isPending}>
              {isPending ? "Creating Session..." : "Start Interview"}
            </Button>
          </Grid>
        </Grid>
      </form>
    </AuthWrapper>
  );
};

export default InterviewSetup;
