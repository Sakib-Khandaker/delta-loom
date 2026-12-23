import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

function refreshSite() {
  try {
    revalidatePath('/', 'layout')
    revalidatePath('/sitemap.xml')
  } catch (err) {
    // Next.js-এর বাইরে (যেমন স্ক্রিপ্ট থেকে) চালালে এটি ব্যর্থ হতে পারে, তাতে সমস্যা নেই
    console.warn('Revalidation skipped:', err)
  }
}

export const revalidateSite: CollectionAfterChangeHook = ({ doc }) => {
  refreshSite()
  return doc
}

export const revalidateSiteOnDelete: CollectionAfterDeleteHook = ({ doc }) => {
  refreshSite()
  return doc
}

export const revalidateSiteGlobal: GlobalAfterChangeHook = ({ doc }) => {
  refreshSite()
  return doc
}