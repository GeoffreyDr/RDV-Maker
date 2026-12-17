import Booking from './anim/Booking.astro';
import Reminders from './anim/Reminders.astro';
import Pipeline from './anim/Pipeline.astro';
import Followup from './anim/Followup.astro';
import Reviews from './anim/Reviews.astro';
import Chat from './anim/Chat.astro';
import Quiz from './anim/Quiz.astro';
import Stack from './anim/Stack.astro';
import Course from './anim/Course.astro';
import Community from './anim/Community.astro';
import Automation from './anim/Automation.astro';
import Consent from './anim/Consent.astro';

/** Visuel animé de couverture de chaque article (clé `cover` du frontmatter). */
export const covers: Record<string, any> = {
  booking: Booking, reminders: Reminders, pipeline: Pipeline, followup: Followup, reviews: Reviews, chat: Chat,
  quiz: Quiz, stack: Stack, course: Course, community: Community, automation: Automation, consent: Consent,
};
