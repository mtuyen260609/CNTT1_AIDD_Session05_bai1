import {useEffect, useState} from 'react';

const WEEKDAYS = [
  'Chủ Nhật',
  'Thứ Hai',
  'Thứ Ba',
  'Thứ Tư',
  'Thứ Năm',
  'Thứ Sáu',
  'Thứ Bảy',
];

function formatBookingDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return `${WEEKDAYS[date.getDay()]}, ${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
}

export default function MyBookings({onBookRoom}) {
  const [confirmId, setConfirmId] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/bookings?owner=Nam')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách lịch.');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const cancelBooking = async (id) => {
    setError('');
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || 'Không thể hủy lịch.');
      }
      setBookings((previous) => previous.filter((booking) => booking.id !== id));
      setConfirmId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p className="status-text">Đang tải lịch đặt phòng...</p>;
  }

  return (
    <section className="my-bookings" aria-label="Lịch của tôi">
      {error && <p className="error-text" role="alert">{error}</p>}
      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>Bạn chưa có lịch đặt phòng nào.</p>
          <button className="btn-primary" onClick={onBookRoom}>Đặt phòng</button>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <div className="booking-card-main">
                <div>
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">{booking.roomName}</p>
                  <p className="booking-time">
                    {formatBookingDate(booking.date)}, {booking.startTime}–{booking.endTime}
                  </p>
                </div>
                {confirmId === booking.id ? (
                  <div className="booking-cancel-confirm" role="group" aria-label="Xác nhận hủy lịch">
                    <p>Bạn có chắc muốn hủy lịch này?</p>
                    <div className="booking-actions">
                      <button className="btn-primary" onClick={() => cancelBooking(booking.id)}>
                        Chắc chắn hủy
                      </button>
                      <button className="btn-secondary" onClick={() => setConfirmId(null)}>
                        Giữ lịch
                      </button>
                    </div>
                  </div>
                ) : (
                  <button className="btn-primary" onClick={() => setConfirmId(booking.id)}>
                    Hủy lịch
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
