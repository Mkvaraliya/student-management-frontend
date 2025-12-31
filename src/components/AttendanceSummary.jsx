const AttendanceSummary = ({ students }) => {
  const total = students.length;
  const present = students.filter((s) => s.isPresent).length;
  const absent = total - present;

  return (
    <div className="bg-gray-100 p-4 rounded shadow flex gap-6">
      <p><strong>Total:</strong> {total}</p>
      <p className="text-green-600">
        <strong>Present:</strong> {present}
      </p>
      <p className="text-red-600">
        <strong>Absent:</strong> {absent}
      </p>
    </div>
  );
};

export default AttendanceSummary;
