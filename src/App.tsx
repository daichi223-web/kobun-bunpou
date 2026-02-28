import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { HomePage } from "./pages/HomePage";
import { LessonDetailPage } from "./pages/LessonDetailPage";
import { MeikaiStudyPage } from "./pages/MeikaiStudyPage";
import { MeikaiDialoguePage } from "./pages/MeikaiDialoguePage";
import { ChallengePage } from "./pages/ChallengePage";
import { ReferencePage } from "./pages/ReferencePage";
import { ReferenceDetailPage } from "./pages/ReferenceDetailPage";
import { ReviewPage } from "./pages/ReviewPage";
import { ProgressPage } from "./pages/ProgressPage";
import { LEGACY_TOPIC_REDIRECT } from "./constants/meikai";

/** Redirect /topic/:topicId → /lesson/:lessonId */
function LegacyTopicRedirect() {
  const { topicId } = useParams<{ topicId: string }>();
  const lessonId = topicId ? LEGACY_TOPIC_REDIRECT[topicId] : undefined;
  if (lessonId) {
    return <Navigate to={`/lesson/${lessonId}`} replace />;
  }
  return <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          {/* New 31-lesson routes */}
          <Route index element={<HomePage />} />
          <Route path="lesson/:lessonId" element={<LessonDetailPage />} />
          <Route path="lesson/:lessonId/study" element={<MeikaiStudyPage />} />
          <Route path="lesson/:lessonId/dialogue" element={<MeikaiDialoguePage />} />
          <Route path="lesson/:lessonId/check" element={<ChallengePage />} />
          <Route path="lesson/:lessonId/test" element={<ChallengePage />} />

          {/* Legacy topic routes (redirect) */}
          <Route path="topic/:topicId" element={<LegacyTopicRedirect />} />
          <Route path="topic/:topicId/lesson" element={<LegacyTopicRedirect />} />
          <Route path="topic/:topicId/challenge" element={<LegacyTopicRedirect />} />

          {/* Shared routes */}
          <Route path="reference" element={<ReferencePage />} />
          <Route path="reference/:grammarId" element={<ReferenceDetailPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="progress" element={<ProgressPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
