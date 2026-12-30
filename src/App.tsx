import { AnimatePresence, motion } from 'motion/react'
import { usePlaybookStore } from './store/usePlaybookStore'
import { Layout } from './components/Layout'
import { OverviewPage } from './components/OverviewPage'
import { AssessmentPage } from './components/AssessmentPage'
import { LabsPage } from './components/LabsPage'
import { CrisisGamePage } from './components/CrisisGamePage'
import { PlaybookPage } from './components/PlaybookPage'
import { TemplatesPage } from './components/TemplatesPage'
import { CoachDrawer } from './components/CoachDrawer'
import { SPRINT_12_WEEKS, SPRINT_90_DAYS } from './data/templatesAndCoaches'

export default function App() {
  const store = usePlaybookStore()
  const completedLabCount = Object.values(store.state.completedLabs).filter(Boolean).length
  const sprintDone =
    SPRINT_90_DAYS.filter((s) => store.state.checkedSprint90[s.id]).length +
    SPRINT_12_WEEKS.filter((s) => store.state.checkedSprint12[s.id]).length
  const sprintTotal = SPRINT_90_DAYS.length + SPRINT_12_WEEKS.length

  return (
    <Layout
      activeNav={store.activeNav}
      onNavigate={store.navigate}
      onOpenCoach={() => store.setCoachOpen(true)}
      completedLabCount={completedLabCount}
      crisisPassed={store.state.crisisBestScore !== null && store.state.crisisBestScore >= 60}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={store.activeNav}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          {store.activeNav === 'overview' && (
            <OverviewPage
              onNavigate={store.navigate}
              onJumpToLab={store.jumpToLab}
              onJumpToSkill={store.jumpToSkill}
              topGaps={store.topGaps}
              completedLabs={store.state.completedLabs}
              crisisBestScore={store.state.crisisBestScore}
              sprintDone={sprintDone}
              sprintTotal={sprintTotal}
            />
          )}

          {store.activeNav === 'assessment' && (
            <AssessmentPage
              scores={store.state.scores}
              targetLevel={store.state.targetLevel}
              selectedRoute={store.state.selectedRoute}
              antiInflation={store.state.antiInflation}
              topGaps={store.topGaps}
              onScoreChange={store.setScore}
              onTargetChange={store.setTargetLevel}
              onRouteChange={store.setSelectedRoute}
              onToggleCheck={store.toggleAntiInflation}
              onReset={store.resetAll}
              onJumpToSkill={store.jumpToSkill}
              onJumpToLab={store.jumpToLab}
            />
          )}

          {store.activeNav === 'labs' && (
            <LabsPage
              activeLab={store.activeLab}
              onChangeLab={store.setActiveLab}
              completedLabs={store.state.completedLabs}
              onMarkCompleted={store.markLabCompleted}
            />
          )}

          {store.activeNav === 'crisis' && (
            <CrisisGamePage
              bestScore={store.state.crisisBestScore}
              onFinish={store.recordCrisisScore}
              onOpenCoach={(ctx) => store.openCoach('fde', ctx)}
            />
          )}

          {store.activeNav === 'playbook' && (
            <PlaybookPage
              focusSkillId={store.focusSkillId}
              onClearFocus={() => store.setFocusSkillId(null)}
              selectedRoute={store.state.selectedRoute}
              checkedSprint90={store.state.checkedSprint90}
              checkedSprint12={store.state.checkedSprint12}
              onToggleSprint90={store.toggleSprint90}
              onToggleSprint12={store.toggleSprint12}
              onOpenCoach={store.openCoach}
              onJumpToLab={store.jumpToLab}
            />
          )}

          {store.activeNav === 'templates' && (
            <TemplatesPage
              drafts={store.state.templateDrafts}
              onFieldChange={store.setTemplateField}
              onOpenCoach={store.openCoach}
            />
          )}
        </motion.div>
      </AnimatePresence>

      <CoachDrawer
        open={store.coachOpen}
        coachId={store.activeCoachId}
        contextText={store.coachContext}
        apiSettings={store.state.apiSettings}
        onClose={() => store.setCoachOpen(false)}
        onSelectCoach={store.setActiveCoachId}
        onUpdateContext={store.setCoachContext}
        onSaveApi={store.setApiSettings}
      />
    </Layout>
  )
}
