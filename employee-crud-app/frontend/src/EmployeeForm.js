import React, { useEffect, useRef, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import axios from 'axios';

export default function EmployeeForm(){
  const gridRef = useRef(null);
  const [rowData, setRowData] = useState([]);
  const [form, setForm] = useState({ first_name:'', last_name:'', email:'', department:'', salary:'' });
  const [editingId, setEditingId] = useState(null);

  const columnDefs = [
    { headerName: 'ID', field: 'id', width: 80 },
    { headerName: 'First Name', field: 'first_name', sortable: true, filter: true },
    { headerName: 'Last Name', field: 'last_name', sortable: true, filter: true },
    { headerName: 'Email', field: 'email', sortable: true, filter: true },
    { headerName: 'Department', field: 'department', sortable: true, filter: true },
    { headerName: 'Salary', field: 'salary', sortable: true, filter: true },
    {
      headerName: 'Actions', field: 'actions', cellRenderer: params => {
        return React.createElement('div', {},
          React.createElement('button',{ onClick:()=>onEdit(params.data) }, 'Edit'),
          React.createElement('button',{ onClick:()=>onDelete(params.data.id), style:{marginLeft:8} }, 'Delete')
        );
      }
    }
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get('http://localhost:4000/api/employees');
    setRowData(res.data);
  };

  const onChange = (e) => {
    setForm(prev => ({...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if(editingId){
      await axios.put(`http://localhost:4000/api/employees/${editingId}`, form);
    } else {
      await axios.post('http://localhost:4000/api/employees', form);
    }
    setForm({ first_name:'', last_name:'', email:'', department:'', salary:'' });
    setEditingId(null);
    fetchData();
  };

  const onEdit = (data) => {
    setForm({
      first_name: data.first_name || '',
      last_name: data.last_name || '',
      email: data.email || '',
      department: data.department || '',
      salary: data.salary || ''
    });
    setEditingId(data.id);
    // Optionally focus first input
  };

  const onDelete = async (id) => {
    if(!window.confirm('Delete this employee?')) return;
    await axios.delete(`http://localhost:4000/api/employees/${id}`);
    fetchData();
  };

  // External filter input change handler — filters by a specific column (e.g., department)
  const onFilterInputChange = (e) => {
    const value = e.target.value;
    // Use setFilterModel to set quick filter for the 'department' column
    // We'll set a filter model that applies a contains filter on department
    if(!gridRef.current) return;
    const api = gridRef.current.api;
    if(!value){
      api.setFilterModel(null);
      api.onFilterChanged();
      return;
    }
    const model = {
      department: {
        filterType: 'text',
        type: 'contains',
        filter: value
      }
    };
    api.setFilterModel(model);
    api.onFilterChanged();
  };

  const onGridReady = (params) => {
    // keep ref populated (ag-grid will set gridRef via ref prop)
  };

  return (
    <div>
      <div className="controls">
        <input placeholder="Filter by department..." onChange={onFilterInputChange} />
        <div style={{marginLeft:'auto'}}>
          <small>Rows: {rowData.length}</small>
        </div>
      </div>

      <div className="ag-theme-alpine">
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={{flex:1, minWidth:100, resizable:true}}
          onGridReady={onGridReady}
          domLayout="normal"
        />
      </div>

      <hr />
      <h3>{editingId ? 'Edit Employee' : 'Add Employee'}</h3>
      <form onSubmit={onSubmit}>
        <input name="first_name" value={form.first_name} onChange={onChange} placeholder="First name" required />
        <input name="last_name" value={form.last_name} onChange={onChange} placeholder="Last name" style={{marginLeft:8}} />
        <input name="email" value={form.email} onChange={onChange} placeholder="Email" required style={{marginLeft:8}} />
        <input name="department" value={form.department} onChange={onChange} placeholder="Department" style={{marginLeft:8}} />
        <input name="salary" value={form.salary} onChange={onChange} placeholder="Salary" style={{marginLeft:8}} />
        <button type="submit" style={{marginLeft:8}}>{editingId ? 'Update' : 'Create'}</button>
        {editingId && <button type="button" onClick={()=>{ setEditingId(null); setForm({ first_name:'', last_name:'', email:'', department:'', salary:'' }) }} style={{marginLeft:8}}>Cancel</button>}
      </form>
    </div>
  );
}
