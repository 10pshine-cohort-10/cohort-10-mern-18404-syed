import type { Note } from '../types/note'
export const mockNotes: Note[] = [
 { id:'1', title:'Ideas for the new project', content:'Explore a calmer dashboard layout, keep navigation simple, and make the most-used actions easy to reach.', category:'Work', updatedAt:'Today', color:'lavender', favorite:true, archived:false },
 { id:'2', title:'Weekend reading list', content:'The Design of Everyday Things\nAtomic Habits\nDeep Work', category:'Personal', updatedAt:'Yesterday', color:'peach', favorite:true, archived:false },
 { id:'3', title:'Meeting notes', content:'Discuss milestones, agree on next deliverables, and share the updated timeline with the team.', category:'Work', updatedAt:'Nov 28', color:'mint', favorite:false, archived:false },
 { id:'4', title:'Things to remember', content:'Pick up groceries\nReply to the email\nBook the appointment', category:'Personal', updatedAt:'Nov 26', color:'blue', favorite:false, archived:false },
 { id:'5', title:'App inspiration', content:'Soft neutral surfaces, thoughtful spacing, clear typography, and a single confident accent color.', category:'Ideas', updatedAt:'Nov 24', color:'lavender', favorite:true, archived:false },
 { id:'6', title:'Old sprint checklist', content:'Previous sprint tasks and completed milestones.', category:'Work', updatedAt:'Nov 12', color:'mint', favorite:false, archived:true },
]
