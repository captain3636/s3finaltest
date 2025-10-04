import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Avatar, Button, Tag, Modal, Form, Input, DatePicker, Select, message, Space } from 'antd';
import { User, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Card({ item }){
  return (
    <motion.div whileHover={{ translateY:-6 }} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.32 }}>
      <div className="pro-card">
        <div className="meta">
          <Avatar size={64} icon={<User />} style={{ background:'#0b5fff' }} />
          <div className="info">
            <h3>{item.user?.name || 'Chưa có tên'}</h3>
            <p>{item.user?.email}</p>
          </div>
        </div>
        <div style={{display:'flex', gap:8, marginTop:8}}>
          <Tag color="default">Mã GV: {item.code}</Tag>
          {item.positions?.slice(0,2).map(p=> <Tag key={p._id}>{p.name}</Tag>)}
        </div>
        <div style={{marginTop:10, color:'#475569'}}>{item.degrees && item.degrees.length>0 ? item.degrees[0].school : ''}</div>
        <div className="actions-row">
          <Button type="primary" size="small">Xem chi tiết</Button>
          <Button size="small">Liên hệ</Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function TeachersGrid(){
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [positions, setPositions] = useState([]);
  const [form] = Form.useForm();

  useEffect(()=>{
    let mounted = true;
    async function fetchData(){
      setLoading(true);
      try{
        const res = await axios.get(`${API}/teachers?page=1&limit=12`);
        if(mounted) setData(res.data.data || []);
      }catch(e){ console.error(e); }
      setLoading(false);
    }
    fetchData();
    return ()=> mounted=false;
  }, []);

  useEffect(()=>{ fetchPositions(); }, []);

  async function fetchPositions(){
    try{
      const res = await axios.get(`${API}/teacher-positions`);
      setPositions(res.data || []);
    }catch(e){ console.error(e); }
  }

  const openModal = () => { setModalOpen(true); }
  const closeModal = () => { setModalOpen(false); form.resetFields(); }

  const onFinish = async (vals) => {
    const payload = {
      user: {
        name: vals.name,
        email: vals.email,
        phoneNumber: vals.phone,
        address: vals.address
      },
      startDate: vals.startDate ? vals.startDate.format() : null,
      teacherPositions: vals.positions || [],
      degrees: []
    };
    try{
      await axios.post(`${API}/teachers`, payload);
      message.success('Tạo mới thành công');
      closeModal();
      // refresh list
      const res = await axios.get(`${API}/teachers?page=1&limit=12`);
      setData(res.data.data || []);
    }catch(err){
      message.error(err?.response?.data?.message || 'Tạo mới thất bại');
    }
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h2 style={{margin:0}}>Danh sách giáo viên</h2>
        <div>
          <Space>
            <Button onClick={openModal} type="primary">➕ Thêm giáo viên</Button>
          </Space>
        </div>
      </div>
      <div className="card-grid">
        {data.map(d => <Card key={d._id || d.code} item={d} />)}
      </div>

      <Modal title="Thêm giáo viên" open={modalOpen} onCancel={closeModal} footer={null} destroyOnClose>
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}>
            <Input placeholder="Họ và tên" />
          </Form.Item>

          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Email không hợp lệ' }]}>
            <Input placeholder="example@domain.com" />
          </Form.Item>

          <Form.Item name="phone" label="Số điện thoại">
            <Input placeholder="0901234567" />
          </Form.Item>

          <Form.Item name="address" label="Địa chỉ">
            <Input placeholder="Địa chỉ" />
          </Form.Item>

          <Form.Item name="startDate" label="Ngày bắt đầu công tác">
            <DatePicker style={{width:'100%'}} />
          </Form.Item>

          <Form.Item name="positions" label="Vị trí công tác">
            <Select mode="multiple" placeholder="Chọn vị trí công tác">
              {positions.map(p => <Select.Option key={p._id} value={p._id}>{p.name}</Select.Option>)}
            </Select>
          </Form.Item>

          <Form.Item style={{textAlign:'right'}}>
            <Button onClick={closeModal} style={{marginRight:8}}>Hủy</Button>
            <Button type="primary" htmlType="submit">Lưu</Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
