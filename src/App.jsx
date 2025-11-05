import React, { useState } from 'react';
import { Button, Input, Container } from 'reactstrap';
import classNames from 'classnames';

const App = () => {
  const [status, setStatus] = useState(null);
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(inputValue.trim().length > 3 ? 'success' : 'error');
  };

  const messageClass = classNames('message', {
    success: status === 'success',
    error: status === 'error'
  });

  return (
    <Container>
      <h1>Demo nhỏ</h1>
      <form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Nhập ít nhất 4 ký tự"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="mb-2"
        />
        <Button color="primary" type="submit">Kiểm tra</Button>
      </form>
      {status && <div className={messageClass}>{status === 'success' ? 'Thành công!' : 'Có lỗi, nhập lại.'}</div>}
    </Container>
  );
};

export default App;
