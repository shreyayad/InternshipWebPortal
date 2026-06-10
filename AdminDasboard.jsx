import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Toolbar } from "primereact/toolbar";
import { Button } from "primereact/button";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Card } from "primereact/card";
import "primereact/resources/themes/lara-light-indigo/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState(null);
  const [assigneeFilter, setAssigneeFilter] = useState(null);

  const statuses = ["All statuses", "Open", "In Progress", "Closed"];
  const priorities = ["All priorities", "Low", "Medium", "High"];
  const assignees = ["All", "Bijendra Kumar", "Jamal Athar", "Vinay Sunkoju"];

  const tickets = [
    {
      id: 1,
      title: "Google",
      status: "Closed",
      priority: "Low",
      assignee: "Bijendra Kumar",
      date: "2/10/2025",
    },
    {
      id: 3,
      title: "Flipkart",
      status: "In Progress",
      priority: "High",
      assignee: "Jamal Athar",
      date: "2/10/2025",
    },
    {
      id: 4,
      title: "A3tech",
      status: "Open",
      priority: "High",
      assignee: "Vinay Sunkoju",
      date: "2/10/2025",
    },
    {
      id: 5,
      title: "JNCB",
      status: "Open",
      priority: "High",
      assignee: "Bijendra Kumar",
      date: "2/10/2025",
    },
  ];

  return (
    <div className="p-4">
      {/* Navbar using PrimeReact Toolbar */}
      <Toolbar
        className="mb-4"
        left={
          <div className="flex gap-2">
            <Button
              label="Home"
              icon="pi pi-home"
              onClick={() => navigate("/home")}
              className="p-button-text"
            />
            <Button
              label="About Us"
              icon="pi pi-info-circle"
              onClick={() => navigate("/about")}
              className="p-button-text"
            />
            <Button
              label="Contact Us"
              icon="pi pi-envelope"
              onClick={() => navigate("/Contact")}
              className="p-button-text"
            />
          </div>
        }
      />

      <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>

      <div className="grid mb-4">
        {["Total Tickets", "Open", "In Progress", "Closed"].map(
          (category, index) => (
            <div className="col-3" key={index}>
              <Card title={category} className="p-shadow-3 p-3 text-center">
                <h3>{[5, 2, 2, 1][index]}</h3>
              </Card>
            </div>
          )
        )}
      </div>

      <div className="grid mb-3">
        <div className="col-3">
          <InputText
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tickets..."
            className="w-full"
          />
        </div>
        <div className="col-3">
          <Dropdown
            value={statusFilter}
            options={statuses}
            onChange={(e) => setStatusFilter(e.value)}
            placeholder="Status"
            className="w-full"
          />
        </div>
        <div className="col-3">
          <Dropdown
            value={priorityFilter}
            options={priorities}
            onChange={(e) => setPriorityFilter(e.value)}
            placeholder="Priority"
            className="w-full"
          />
        </div>
        <div className="col-3">
          <Dropdown
            value={assigneeFilter}
            options={assignees}
            onChange={(e) => setAssigneeFilter(e.value)}
            placeholder="Assignee"
            className="w-full"
          />
        </div>
      </div>

      <DataTable
        value={tickets}
        paginator
        rows={5}
        className="p-datatable-gridlines"
      >
        <Column field="id" header="ID" />
        <Column field="title" header="Title" />
        <Column field="status" header="Status" />
        <Column field="priority" header="Priority" />
        <Column field="assignee" header="Assignee" />
        <Column field="date" header="Created" />
        <Column
          header="Actions"
          body={() => (
            <>
              <Button
                label="Edit"
                className="p-button-sm p-button-warning mr-2"
              />
              <Button label="Delete" className="p-button-sm p-button-danger" />
            </>
          )}
        />
      </DataTable>
    </div>
  );
};

export default AdminDashboard;
