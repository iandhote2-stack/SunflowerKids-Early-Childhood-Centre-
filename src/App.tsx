/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Pillars } from "./components/Pillars";
import { Programs } from "./components/Programs";
import { CommunityHub } from "./components/CommunityHub";
import { Footer } from "./components/Footer";
import { EnrollFAB } from "./components/EnrollFAB";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Programs />
        <CommunityHub />
      </main>
      <Footer />
      <EnrollFAB />
    </div>
  );
}


