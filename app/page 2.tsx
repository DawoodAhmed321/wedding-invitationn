import { Suspense } from "react";
import { LanguagePicker, PickerView } from "./components/LanguagePicker";

/** Fallback landing page: lets a visitor choose a language. */
export default function Home() {
  return (
    <Suspense fallback={<PickerView guest={null} />}>
      <LanguagePicker />
    </Suspense>
  );
}
