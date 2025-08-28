import {  useState } from "react";

import PlusIcon from "../assets/PlusIcon";
import ShareIcon from "../assets/ShareIcon";
import { Button } from "../components/Button";
import Card from "../components/Card";
import { CreatContent } from "../components/CreatContent";
import { Sidebar } from "../components/Sidebar";
import { useContent } from "../hooks/useContent";


export const Dashboard = () => {

  const [modalOpen, setModalOpen] = useState(false);
  const content = useContent();

  return (
    // sdasd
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
        <div className="grid grid-cols-3 gap-4 mt-4">
         
          {content.map((c: any) => (
            <Card
              key={c._id}
              title={c.title}
              type={c.type}
              link={c.link}
              contentId={c._id}
            />
          ))}
         
        </div>
      </div>
    </div>
  );
}

