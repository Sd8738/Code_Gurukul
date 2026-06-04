// Code Gurukul Admin Panel Engine

// Global state holding all loaded inquiries
let allInquiries = [];

document.addEventListener('DOMContentLoaded', () => {
  // Initialize icons
  lucide.createIcons();
  
  // Load Theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  // Theme button click handler
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
  
  // Initialize real-time Cloud Firestore subscription
  subscribeToInquiries();
});

// --- Course ID Mapper ---
const courseNameMap = {
  python: 'Python Programming',
  c: 'C Programming',
  web: 'Web Development',
  dsa: 'Data Structures & Algorithms',
  prompt: 'Prompt Engineering'
};

// --- Subscribe to Firestore Real-time Updates ---
function subscribeToInquiries() {
  const tableBody = document.getElementById('inquiriesTableBody');
  const emptyState = document.getElementById('tableEmptyState');
  
  // Show loading indicator in table
  tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:40px; color:var(--text-muted);"><i data-lucide="loader" class="animate-spin" style="margin-right:8px; display:inline-block; vertical-align:middle;"></i> Connecting to database...</td></tr>`;
  lucide.createIcons();

  db.collection("inquiries").orderBy("date", "desc").onSnapshot((snapshot) => {
    allInquiries = [];
    snapshot.forEach((doc) => {
      allInquiries.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    // Trigger render with current search query (if any)
    const searchQuery = document.getElementById('adminSearch') ? document.getElementById('adminSearch').value : '';
    renderInquiries(searchQuery);
  }, (error) => {
    console.error("Firestore subscription error:", error);
    tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:40px; color:#ef4444;">Failed to connect to Firebase. Check console for details.</td></tr>`;
  });
}

// --- Render Table & Stats ---
function renderInquiries(filterQuery = '') {
  const tableBody = document.getElementById('inquiriesTableBody');
  const emptyState = document.getElementById('tableEmptyState');
  
  // Clear table
  tableBody.innerHTML = '';
  
  // Stats Counters
  let total = allInquiries.length;
  let pending = 0;
  let contacted = 0;
  
  const filtered = allInquiries.filter(item => {
    // Count stats before filtering
    if (item.status === 'pending') pending++;
    if (item.status === 'contacted') contacted++;
    
    // Search filter
    if (!filterQuery) return true;
    const query = filterQuery.toLowerCase();
    const courseName = (courseNameMap[item.course] || item.course || '').toLowerCase();
    const name = (item.name || '').toLowerCase();
    const email = (item.email || '').toLowerCase();
    const phone = (item.phone || '');
    
    return (
      name.includes(query) ||
      email.includes(query) ||
      phone.includes(query) ||
      courseName.includes(query)
    );
  });
  
  // Update Stats UI
  document.getElementById('statTotalVal').innerText = total;
  document.getElementById('statPendingVal').innerText = pending;
  document.getElementById('statContactedVal').innerText = contacted;
  
  if (filtered.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    
    // Generate Row Items
    filtered.forEach(item => {
      const row = document.createElement('tr');
      
      // Date Formatter
      const dateObj = item.date ? new Date(item.date) : new Date();
      const formattedDate = dateObj.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      
      const courseLabel = courseNameMap[item.course] || item.course || 'Unknown';
      const statusBadge = item.status === 'contacted' 
        ? `<span class="badge badge-contacted"><i data-lucide="check" style="width:12px; height:12px; margin-right:4px;"></i>Contacted</span>`
        : `<span class="badge badge-pending"><i data-lucide="clock" style="width:12px; height:12px; margin-right:4px;"></i>Pending</span>`;
        
      const statusToggleBtn = item.status === 'contacted'
        ? `<button class="action-btn" onclick="toggleStatus('${item.id}', 'pending')">Mark Pending</button>`
        : `<button class="action-btn" onclick="toggleStatus('${item.id}', 'contacted')">Mark Contacted</button>`;
      
      row.innerHTML = `
        <td>
          <div style="font-weight: 600; color: var(--text-primary);">${escapeHTML(item.name)}</div>
          <div style="font-size: 0.8rem; color: var(--text-muted); font-style: italic; max-width: 250px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;" title="${escapeHTML(item.message || 'No additional message')}">
            "${escapeHTML(item.message || 'No message')}"
          </div>
        </td>
        <td>
          <div style="font-weight: 500;">${courseLabel}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">₹2000 Fee</div>
        </td>
        <td>
          <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
            <i data-lucide="mail" style="width:13px; height:13px; color:var(--text-muted);"></i>
            <span>${escapeHTML(item.email)}</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <i data-lucide="phone" style="width:13px; height:13px; color:var(--text-muted);"></i>
            <span>${escapeHTML(item.phone)}</span>
          </div>
        </td>
        <td>
          <div style="font-size: 0.85rem;">${formattedDate}</div>
        </td>
        <td>
          ${statusBadge}
        </td>
        <td>
          <div class="actions-cell">
            ${statusToggleBtn}
            <button class="action-btn btn-delete" onclick="deleteInquiry('${item.id}')">
              <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
            </button>
          </div>
        </td>
      `;
      
      tableBody.appendChild(row);
    });
  }
  
  // Reinitialize icons in table rows
  lucide.createIcons();
}

// --- Search Filter ---
function filterInquiries() {
  const query = document.getElementById('adminSearch').value;
  renderInquiries(query);
}

// --- Toggle Status ---
function toggleStatus(id, newStatus) {
  db.collection("inquiries").doc(id).update({
    status: newStatus
  }).catch(error => {
    console.error("Error updating status:", error);
    alert("Failed to update status in Firebase.");
  });
}

// --- Delete Inquiry ---
function deleteInquiry(id) {
  if (confirm('Are you sure you want to delete this student inquiry from the database? This action is permanent.')) {
    db.collection("inquiries").doc(id).delete().catch(error => {
      console.error("Error deleting document:", error);
      alert("Failed to delete record from Firebase.");
    });
  }
}

// --- Seed Mock Data ---
function generateMockData() {
  const mockRecords = [
    {
      name: 'Rahul Sharma',
      email: 'rahul.sharma@outlook.com',
      phone: '+91 98765 11223',
      course: 'python',
      message: 'I want to know if there is a weekday evening slot. I am in college.',
      date: new Date(Date.now() - 4 * 3600000).toISOString(),
      status: 'pending'
    },
    {
      name: 'Sneha Patel',
      email: 'sneha.patel@gmail.com',
      phone: '+91 99887 76655',
      course: 'web',
      message: 'I want to build standard static portfolio websites. Beginner here.',
      date: new Date(Date.now() - 24 * 3600000).toISOString(),
      status: 'contacted'
    },
    {
      name: 'Anish Verma',
      email: 'anish.verma@yahoo.com',
      phone: '+91 88776 65544',
      course: 'dsa',
      message: 'Is the curriculum useful for tech placements? I know core C basics.',
      date: new Date(Date.now() - 3 * 86400000).toISOString(),
      status: 'pending'
    },
    {
      name: 'Karan Malhotra',
      email: 'karan.m@gmail.com',
      phone: '+91 97766 55443',
      course: 'c',
      message: 'Need to master pointers for my university examination.',
      date: new Date(Date.now() - 5 * 86400000).toISOString(),
      status: 'contacted'
    },
    {
      name: 'Divya Sen',
      email: 'divyasen@outlook.com',
      phone: '+91 88123 45678',
      course: 'prompt',
      message: 'Excited about ChatGPT scripting and Prompt templates.',
      date: new Date(Date.now() - 7 * 86400000).toISOString(),
      status: 'pending'
    }
  ];

  // Write batches to Firestore
  const seedBtn = document.getElementById('seedDataBtn');
  const originalText = seedBtn.innerHTML;
  seedBtn.disabled = true;
  seedBtn.innerText = 'Seeding...';

  const batch = db.batch();
  mockRecords.forEach(record => {
    const docRef = db.collection("inquiries").doc();
    batch.set(docRef, record);
  });

  batch.commit()
    .then(() => {
      alert("Mock inquiries successfully added to your live database!");
    })
    .catch(error => {
      console.error("Error seeding mock data:", error);
      alert("Failed to seed mock data in Firebase. Make sure security rules are set to test mode.");
    })
    .finally(() => {
      seedBtn.disabled = false;
      seedBtn.innerHTML = originalText;
    });
}

// --- Export to JSON file ---
function exportToJSON() {
  if (allInquiries.length === 0) {
    alert('No data to export.');
    return;
  }
  
  const dataStr = JSON.stringify(allInquiries, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `codegurukul_inquiries_${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);
  a.click();
  
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// --- Escape HTML to prevent XSS ---
function escapeHTML(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
