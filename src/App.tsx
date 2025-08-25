import { useState } from "react";
import "./App.css";
import PlusIcon from "./assets/PlusIcon";
import ShareIcon from "./assets/ShareIcon";
import { Button } from "./components/Button";
import Card from "./components/Card";
import { CreatContent } from "./components/CreatContent";
import { Sidebar } from "./components/Sidebar";
import { Signup } from "./components/Signup";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="flex">
      <Sidebar />

      <div className="bg-gray-50 w-full pb-100 ml-72 p-2">
        {modalOpen && (
          <CreatContent
            open={modalOpen}
            onClose={() => {
              setModalOpen(false);
            }}
          />
        )}

        <div className="flex justify-end  ">
          <Button
            onClick={() => setModalOpen(true)}
            variant="primary"
            size="md"
            label="Add Content"
            startIcon={<PlusIcon size="md" />}
          />

          <Button
            variant="secondary"
            size="md"
            label="Share Brain"
            startIcon={<ShareIcon size="md" />}
          />
        </div>
        <div className="flex gap-4 mt-4">
          <Card
            twitterId="1922211942841856240"
            title="Project Ideas"
            type="x"
            link="fedfe"
          />
          <Card
            title="Project Ideas"
            type="youtube"
            link="https://youtu.be/tYKrORILFOg?feature=shared"
          />
        </div>
      </div>
    </div>
  );
}

export default App;
