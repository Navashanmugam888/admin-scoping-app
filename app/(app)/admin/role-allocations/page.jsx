'use client';
import { useEffect, useState, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { InputText } from 'primereact/inputtext';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';

export default function ManageScoping() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const toast = useRef(null);
  const [tierData, setTierData] = useState([]);
  const [tierThresholds, setTierThresholds] = useState([]);
  const [availableRoles, setAvailableRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  // Role columns - these are the roles from your Excel
  const roles = [
    { field: 'pm1', header: 'PM' },
    { field: 'pm2', header: 'PM' },
    { field: 'architect', header: 'Architect' },
    { field: 'srDeliveryLead', header: 'Sr. Delivery Lead' },
    { field: 'deliveryLead', header: 'Delivery Lead' },
    { field: 'appLead1', header: 'App Lead' },
    { field: 'appLead2', header: 'App Lead' },
    { field: 'appDeveloper1', header: 'App Developer' },
    { field: 'appDeveloper2', header: 'App Developer' },
    { field: 'integrationLead', header: 'Integration Lead' },
    { field: 'integrationDeveloper', header: 'Integration Developer' },
    { field: 'reportingLead', header: 'Reporting Lead' },
    { field: 'securityLead', header: 'Security Lead' }
  ];

  // Initial data from your Excel table
  const initialData = [
    { activity: 'Project Initiation and Planning', pm1: 50, pm2: 50, architect: 100, srDeliveryLead: 50, deliveryLead: 50, appLead1: 0, appLead2: 0, appDeveloper1: 0, appDeveloper2: 0, integrationLead: 0, integrationDeveloper: 0, reportingLead: 0, securityLead: 0 },
    { activity: 'Creating and Managing EPM Cloud Infrastructure', pm1: 50, pm2: 50, architect: 0, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 0, appDeveloper2: 0, integrationLead: 0, integrationDeveloper: 0, reportingLead: 0, securityLead: 0 },
    { activity: 'Requirement Gathering, Read back and Client Sign-off', pm1: 50, pm2: 50, architect: 100, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 0, appDeveloper2: 0, integrationLead: 20, integrationDeveloper: 20, reportingLead: 0, securityLead: 0 },
    { activity: 'Design', pm1: 50, pm2: 50, architect: 100, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 0, appDeveloper2: 0, integrationLead: 20, integrationDeveloper: 20, reportingLead: 0, securityLead: 0 },
    { activity: 'Build and Configure FCC', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 0, integrationDeveloper: 0, reportingLead: 0, securityLead: 0 },
    { activity: 'Setup Application Features', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 0, integrationDeveloper: 0, reportingLead: 0, securityLead: 0 },
    { activity: 'Application Customization', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 0, integrationDeveloper: 0, reportingLead: 0, securityLead: 0 },
    { activity: 'Calculations', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 0, integrationDeveloper: 0, reportingLead: 0, securityLead: 0 },
    { activity: 'Security', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 20, integrationDeveloper: 20, reportingLead: 0, securityLead: 100 },
    { activity: 'Historical Data', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 0, integrationDeveloper: 0, reportingLead: 0, securityLead: 0 },
    { activity: 'Integrations', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 100, integrationDeveloper: 100, reportingLead: 0, securityLead: 0 },
    { activity: 'Reporting', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 0, integrationDeveloper: 0, reportingLead: 100, securityLead: 0 },
    { activity: 'Automations', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 100, integrationDeveloper: 100, reportingLead: 0, securityLead: 0 },
    { activity: 'Testing/Training', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 50, integrationDeveloper: 50, reportingLead: 20, securityLead: 0 },
    { activity: 'Transition', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 50, integrationDeveloper: 50, reportingLead: 0, securityLead: 0 },
    { activity: 'Documentations', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 50, integrationDeveloper: 50, reportingLead: 0, securityLead: 0 },
    { activity: 'Change Management', pm1: 50, pm2: 50, architect: 20, srDeliveryLead: 50, deliveryLead: 50, appLead1: 100, appLead2: 100, appDeveloper1: 100, appDeveloper2: 100, integrationLead: 50, integrationDeveloper: 50, reportingLead: 0, securityLead: 0 }
  ];

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/');
    } else if (status === 'authenticated' && session?.user?.role !== 'SUPER_ADMIN') {
      router.push('/dashboard');
    } else if (status === 'authenticated') {
      setTierData(initialData);
      
      // Initialize tier thresholds
      setTierThresholds([
        { tier: 'Tier 1 - Jumpstart', minWeightage: 0, maxWeightage: 60 },
        { tier: 'Tier 2 - Foundation Plus', minWeightage: 61, maxWeightage: 100 },
        { tier: 'Tier 3 - Enhanced Scope', minWeightage: 101, maxWeightage: 150 },
        { tier: 'Tier 4 - Advanced Enablement', minWeightage: 151, maxWeightage: 200 },
        { tier: 'Tier 5 - Full Spectrum', minWeightage: 201, maxWeightage: 999 }
      ]);
      
      // Initialize available roles
      setAvailableRoles([
        { id: 1, roleName: 'PM USA', location: 'USA' },
        { id: 2, roleName: 'PM India', location: 'India' },
        { id: 3, roleName: 'Architect USA', location: 'USA' },
        { id: 4, roleName: 'Sr. Delivery Lead USA', location: 'USA' },
        { id: 5, roleName: 'Delivery Lead India', location: 'India' },
        { id: 6, roleName: 'App Lead USA', location: 'USA' },
        { id: 7, roleName: 'App Lead India', location: 'India' },
        { id: 8, roleName: 'App Developer USA', location: 'USA' },
        { id: 9, roleName: 'App Developer India', location: 'India' },
        { id: 10, roleName: 'Integration Lead USA', location: 'USA' },
        { id: 11, roleName: 'Integration Developer India', location: 'India' },
        { id: 12, roleName: 'Reporting Lead USA', location: 'USA' },
        { id: 13, roleName: 'Security Lead USA', location: 'USA' }
      ]);
    }
  }, [status, session, router]);

  const onRowEditComplete = (e) => {
    let _tierData = [...tierData];
    let { newData, index } = e;
    _tierData[index] = newData;
    setTierData(_tierData);
    toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Row updated successfully', life: 3000 });
  };

  const cellEditor = (options) => {
    return (
      <InputText
        type="text"
        value={options.value}
        onChange={(e) => options.editorCallback(e.target.value)}
        className="w-full p-1 text-xs"
      />
    );
  };

  const percentageTemplate = (rowData, column) => {
    return <span className="text-xs">{rowData[column.field]}%</span>;
  };

  const saveAllChanges = () => {
    // TODO: Implement API call to save all configuration data to backend
    toast.current?.show({ 
      severity: 'success', 
      summary: 'Success', 
      detail: 'All changes saved successfully', 
      life: 3000 
    });
  };

  const onTierEditComplete = (e) => {
    let _tierThresholds = [...tierThresholds];
    let { newData, index } = e;
    _tierThresholds[index] = newData;
    setTierThresholds(_tierThresholds);
    toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Tier threshold updated', life: 3000 });
  };

  const onRoleEditComplete = (e) => {
    let _availableRoles = [...availableRoles];
    let { newData, index } = e;
    _availableRoles[index] = newData;
    setAvailableRoles(_availableRoles);
    toast.current?.show({ severity: 'success', summary: 'Success', detail: 'Role updated', life: 3000 });
  };

  const addNewRole = () => {
    const newRole = {
      id: availableRoles.length + 1,
      roleName: 'New Role',
      location: 'USA'
    };
    setAvailableRoles([...availableRoles, newRole]);
    toast.current?.show({ severity: 'info', summary: 'Role Added', detail: 'Edit the new role details', life: 3000 });
  };

  const deleteRole = (rowData) => {
    const _roles = availableRoles.filter(r => r.id !== rowData.id);
    setAvailableRoles(_roles);
    toast.current?.show({ severity: 'success', summary: 'Deleted', detail: 'Role removed', life: 3000 });
  };

  if (status === 'loading' || !session || session?.user?.role !== 'SUPER_ADMIN') {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2d1b4e]"></div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <Toast ref={toast} />

      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <CalculateOutlinedIcon fontSize="large" className="text-[#2d1b4e]" />
            Manage Scoping
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Configure tier definitions and role allocation percentages for scoping calculations
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            label="Manage Users"
            icon="pi pi-users"
            className="p-button-outlined"
            style={{ fontSize: '12px', padding: '8px 16px' }}
            onClick={() => router.push('/admin/users')}
          />
          <Button
            label="Admin Dashboard"
            icon="pi pi-home"
            style={{ fontSize: '10px', padding: '8px 16px', backgroundColor: '#2d1b4e', border: 'none', color: 'white', fontWeight: '400' }}
            onClick={() => router.push('/admin/dashboard')}
          />
        </div>
      </div>

      {/* Info Banner */}
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs text-blue-800">
          <strong>Note:</strong> Configure scoping calculation parameters. Changes will affect all future scoping submissions.
        </p>
      </div>

      {/* Save Button */}
      <div className="mb-4 flex justify-end">
        <Button
          label="Save All Changes"
          icon="pi pi-save"
          style={{ backgroundColor: '#2d1b4e', border: 'none', fontSize: '10px', padding: '8px 16px', color: 'white', fontWeight: '400' }}
          onClick={saveAllChanges}
        />
      </div>

      {/* Custom Tab Buttons */}
      <div className="mb-4 flex gap-2 bg-white p-2 rounded-lg border border-gray-200">
        <button
          onClick={() => setActiveTab(0)}
          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === 0
              ? 'bg-[#2d1b4e] text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Role Allocations
        </button>
        <button
          onClick={() => setActiveTab(1)}
          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === 1
              ? 'bg-[#2d1b4e] text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Tier Thresholds
        </button>
        <button
          onClick={() => setActiveTab(2)}
          className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === 2
              ? 'bg-[#2d1b4e] text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Available Roles
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 0 && (
        <div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-x-auto">
            <DataTable
              value={tierData}
              loading={loading}
              editMode="row"
              dataKey="activity"
              onRowEditComplete={onRowEditComplete}
              className="text-xs"
              scrollable
              scrollHeight="600px"
              style={{ fontSize: '11px' }}
            >
              <Column 
                field="activity" 
                header="Activity" 
                style={{ minWidth: '250px', fontWeight: '600' }} 
                frozen
              />
              
              {roles.map((role) => (
                <Column
                  key={role.field}
                  field={role.field}
                  header={role.header}
                  body={percentageTemplate}
                  editor={(options) => cellEditor(options)}
                  style={{ minWidth: '100px', textAlign: 'center' }}
                />
              ))}

              <Column 
                rowEditor 
                headerStyle={{ width: '80px', minWidth: '80px' }} 
                bodyStyle={{ textAlign: 'center' }}
              />
            </DataTable>
          </div>
        </div>
      )}

      {activeTab === 1 && (
        <div>
          <div className="mb-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-xs text-yellow-800">
              <strong>Info:</strong> Tier thresholds determine which tier a project falls into based on total weightage score.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <DataTable
              value={tierThresholds}
              loading={loading}
              editMode="row"
              dataKey="tier"
              onRowEditComplete={onTierEditComplete}
              className="text-xs"
              style={{ fontSize: '11px' }}
            >
              <Column 
                field="tier" 
                header="Tier Name" 
                style={{ minWidth: '300px', fontWeight: '600' }}
              />
              <Column 
                field="minWeightage" 
                header="Min Weightage" 
                editor={(options) => cellEditor(options)}
                style={{ minWidth: '150px' }}
              />
              <Column 
                field="maxWeightage" 
                header="Max Weightage" 
                editor={(options) => cellEditor(options)}
                style={{ minWidth: '150px' }}
              />
              <Column 
                rowEditor 
                headerStyle={{ width: '80px', minWidth: '80px' }} 
                bodyStyle={{ textAlign: 'center' }}
              />
            </DataTable>
          </div>
        </div>
      )}

      {activeTab === 2 && (
        <div>
          <div className="mb-3 flex justify-between items-center">
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex-1 mr-3">
              <p className="text-xs text-green-800">
                <strong>Info:</strong> Manage the list of roles available for scoping calculations.
              </p>
            </div>
            <Button
              label="Add New Role"
              icon="pi pi-plus"
              style={{ backgroundColor: 'rgba(22, 163, 74, 0.5)', border: 'none', fontSize: '10px', padding: '8px 16px', color: '#2d1b4e', fontWeight: '500' }}
              onClick={addNewRole}
            />
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <DataTable
              value={availableRoles}
              loading={loading}
              editMode="row"
              dataKey="id"
              onRowEditComplete={onRoleEditComplete}
              className="text-xs"
              style={{ fontSize: '11px' }}
            >
              <Column 
                field="roleName" 
                header="Role Name" 
                editor={(options) => cellEditor(options)}
                style={{ minWidth: '300px', fontWeight: '600' }}
              />
              <Column 
                field="location" 
                header="Location" 
                editor={(options) => cellEditor(options)}
                style={{ minWidth: '150px' }}
              />
              <Column 
                rowEditor 
                headerStyle={{ width: '80px', minWidth: '80px' }} 
                bodyStyle={{ textAlign: 'center' }}
              />
              <Column 
                body={(rowData) => (
                  <Button
                    icon="pi pi-trash"
                    className="p-button-text p-button-sm"
                    onClick={() => deleteRole(rowData)}
                    style={{ fontSize: '10px', color: '#dc2626' }}
                  />
                )}
                headerStyle={{ width: '80px', minWidth: '80px' }} 
                bodyStyle={{ textAlign: 'center' }}
              />
            </DataTable>
          </div>
        </div>
      )}
    </div>
  );
}
