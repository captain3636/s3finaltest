import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Table, Modal, Form, Input, message } from 'antd';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function PositionsPage(){
  const [data, setData] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(()=>{ fetchData(); }, []);

  async function fetchData(){
    try{
      const res = await axios.get(`${API}/teacher-positions`);
      setData(res.data || []);
    }catch(e){ console.error(e); }
  }

  const openModal = () => setModalOpen(true);
  const closeModal = () => { setModalOpen(false); form.resetFields(); }

  const onFinish = async (vals) => {
    try{
      await axios.post(`${API}/teacher-positions`, vals);
      message.success('Tạo mới thành công');
      closeModal();
      fetchData();
    }catch(err){
      message.error(err?.response?.data?.message || 'Tạo mới thất bại');
    }
  }

  return (
    <div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <h2 style={{margin:0}}>Danh sách vị trí công tác</h2>
        <Button type="primary" onClick={openModal}>➕ Thêm vị trí</Button>
      </div>

      <Table rowKey="_id" columns={[
        { title: 'Tên vị trí', dataIndex: 'name' },
        { title: 'Mã', dataIndex: 'code' },
        { title: 'Mô tả', dataIndex: 'des' },
        { title: 'Hoạt động', dataIndex: 'isActive', render: v => v ? 'Có' : 'Không' }
      ]} dataSource={data} />

      <Modal title="Thêm vị trí công tác" open={modalOpen} onCancel={closeModal} footer={null} destroyOnClose>
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Form.Item name="name" label="Tên vị trí" rules={[{ required:true, message:'Nhập tên vị trí' }]}>
            <Input placeholder="Tên vị trí" />
          </Form.Item>
          <Form.Item name="code" label="Mã vị trí" rules={[{ required:true, message:'Nhập mã vị trí' }]}>
            <Input placeholder="Mã vị trí (unique)" />
          </Form.Item>
          <Form.Item name="des" label="Mô tả">
            <Input placeholder="Mô tả" />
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
