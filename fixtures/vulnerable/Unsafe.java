// Synthetic scanner fixture ONLY; never execute or deploy.
import java.sql.Connection;
import java.sql.Statement;
import javax.servlet.http.HttpServletRequest;
class Unsafe {
    public void read(HttpServletRequest request, Connection conn) throws Exception {
        String id = request.getParameter("id");
        Statement stmt = conn.createStatement();
        stmt.executeQuery("SELECT * FROM users WHERE id = " + id);
    }
}
