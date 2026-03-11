import styles from './admin.module.css';

export default function AdminDashboard() {
    return (
        <div>
            <div className={styles.header}>
                <h1>Dashboard Snapshot</h1>
                <p>Welcome back, Admin.</p>
            </div>

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <h3>New Orders</h3>
                    <p className={styles.statNumber}>12</p>
                    <span>Pending preparation</span>
                </div>
                <div className={styles.statCard}>
                    <h3>Total Revenue</h3>
                    <p className={styles.statNumber}>$4,520</p>
                    <span>This month</span>
                </div>
                <div className={styles.statCard}>
                    <h3>Menu Items</h3>
                    <p className={styles.statNumber}>48</p>
                    <span>Available online</span>
                </div>
            </div>

            <div className={styles.recentOrders}>
                <h2>Recent Orders</h2>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Status</th>
                            <th>Total</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>#10024</td>
                            <td>Jane Smith</td>
                            <td><span className={styles.statusNew}>New</span></td>
                            <td>$24.50</td>
                            <td><button className={styles.actionBtn}>View</button></td>
                        </tr>
                        <tr>
                            <td>#10023</td>
                            <td>John Doe</td>
                            <td><span className={styles.statusPrep}>Preparing</span></td>
                            <td>$45.00</td>
                            <td><button className={styles.actionBtn}>View</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
