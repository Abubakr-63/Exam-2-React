import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';

export default function MemberModal({ open, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    image: '',
    name: '',
    phone: '',
    status: 'Active'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        style: { borderRadius: '20px', padding: '10px' }
      }}
    >
      <DialogTitle style={{ fontFamily: 'sans-serif', fontWeight: 'bold' }}>
        Добавить сотрудника
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <div className="flex flex-col gap-5">
            <TextField
              label="Ссылка на изображение"
              name="image"
              value={formData.image}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              required
            />
            
            <TextField
              label="Имя"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              required
            />
            
            <TextField
              label="Телефон"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              fullWidth
              variant="outlined"
              required
            />
            
            <TextField
              select
              label="Статус"
              name="status"
              value={formData.status}
              onChange={handleChange}
              fullWidth
              variant="outlined"
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
            </TextField>
          </div>
        </DialogContent>
        
        <DialogActions style={{ padding: '20px' }}>
          <Button onClick={onClose} color="inherit">
            Отмена
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Сохранить
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
