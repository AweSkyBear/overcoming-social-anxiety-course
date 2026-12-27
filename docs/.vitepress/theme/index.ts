import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import SequencePlayer from './components/SequencePlayer.vue'
import Quiz from './components/Quiz.vue'
import VideoEmbed from './components/VideoEmbed.vue'
import LessonMeta from './components/LessonMeta.vue'
import LessonFooter from './components/LessonFooter.vue'
import CourseProgress from './components/CourseProgress.vue'
import LabCard from './components/LabCard.vue'
import Worksheet from './components/Worksheet.vue'
import FearLadder from './components/FearLadder.vue'
import PredictionLog from './components/PredictionLog.vue'
import BreathPacer from './components/BreathPacer.vue'
import MissionPicker from './components/MissionPicker.vue'
import DataBackup from './components/DataBackup.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(LessonMeta),
      'doc-after': () => h(LessonFooter),
    })
  },
  enhanceApp({ app }) {
    app.component('SequencePlayer', SequencePlayer)
    app.component('Quiz', Quiz)
    app.component('VideoEmbed', VideoEmbed)
    app.component('CourseProgress', CourseProgress)
    app.component('LabCard', LabCard)
    app.component('Worksheet', Worksheet)
    app.component('FearLadder', FearLadder)
    app.component('PredictionLog', PredictionLog)
    app.component('BreathPacer', BreathPacer)
    app.component('MissionPicker', MissionPicker)
    app.component('DataBackup', DataBackup)
  },
} satisfies Theme
