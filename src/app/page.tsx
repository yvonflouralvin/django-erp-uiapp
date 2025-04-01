// pages/some-page.js (or any other server-side page)

import { redirect } from "next/navigation";

export default function Page() {
  return redirect('/dashboard')
}