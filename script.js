document.addEventListener('DOMContentLoaded', () => {

    // --- Navigation Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    const pageSections = document.querySelectorAll('.page-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Prevent default only if it's a real tab with data-target
            if (item.hasAttribute('data-target')) {
                e.preventDefault();
                
                // Remove active from all navs
                navItems.forEach(n => n.classList.remove('active'));
                // Add active to clicked nav
                item.classList.add('active');

                // Hide all sections
                pageSections.forEach(sec => sec.classList.remove('active-section'));
                
                // Show target section
                const targetId = item.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active-section');
            }
        });
    });

    // --- Sidebar Toggle for Mobile ---
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');

    menuToggle.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('active');
        } else {
            sidebar.classList.toggle('collapsed');
            document.querySelector('.content-area').classList.toggle('expanded');
        }
    });

    // --- Profile Tabs ---
    const tabBtns = document.querySelectorAll('.info-card .tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            // Hide all tab contents
            const tabContents = document.querySelectorAll('.info-card .tab-content');
            tabContents.forEach(content => {
                content.style.display = 'none';
            });

            // Show the target tab content
            const targetId = btn.getAttribute('data-target');
            if (targetId) {
                document.getElementById(targetId).style.display = 'block';
            }
        });
    });

    // --- Go Top Button ---
    const goTopBtn = document.querySelector('.go-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            goTopBtn.style.display = 'block';
        } else {
            goTopBtn.style.display = 'none';
        }
    });

    goTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Highcharts Initialization ---

    // 1. CGPA Chart
    Highcharts.chart('cgpaChart', {
        chart: {
            type: 'line'
        },
        title: {
            text: null
        },
        xAxis: {
            categories: ['FALL-2023', 'SPRING-2024', 'FALL-2024', 'SPRING-2025', 'SUMMER-2025', 'FALL-2025', 'SPRING-2026'],
            title: {
                text: 'Semester'
            },
            labels: {
                rotation: -45
            }
        },
        yAxis: {
            min: 0,
            max: 4,
            title: {
                text: 'CGPA'
            },
            tickInterval: 2
        },
        legend: {
            align: 'center',
            verticalAlign: 'bottom',
            layout: 'horizontal'
        },
        series: [{
            name: 'CGPA',
            data: [2.96, 2.85, 2.70, 2.68, 2.73, 2.68, 2.65],
            color: '#2196F3',
            dataLabels: {
                enabled: true,
                format: 'CGPA: {y}',
                style: {
                    color: '#00A100', // A slightly darker green for better contrast, similar to screenshot
                    fontWeight: 'bold',
                    textOutline: 'none'
                }
            }
        }],
        credits: {
            enabled: true
        }
    });

    // 2. Credit Hours Chart
    Highcharts.chart('creditHoursChart', {
        chart: {
            type: 'column'
        },
        title: {
            text: null
        },
        xAxis: {
            categories: ['EL400', 'BA353', 'SE497', 'SE353', 'SE353L', 'SE322', 'SE322L', 'SE323', 'SE323L', 'SE484', 'SE484L'],
            title: {
                text: 'Course Code (S-26)'
            },
            labels: {
                rotation: -45
            }
        },
        yAxis: {
            min: 0,
            max: 4,
            title: {
                text: 'Credit Hours'
            },
            tickInterval: 1
        },
        legend: {
            enabled: false
        },
        series: [{
            name: 'Credit Hours',
            data: [3, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1],
            color: '#2196F3'
        }],
        credits: {
            enabled: true
        }
    });

    // 3. Short Attendance Chart (Empty with Custom Text)
    Highcharts.chart('attendanceChart', {
        chart: {
            type: 'scatter'
        },
        title: {
            text: null
        },
        xAxis: {
            title: {
                text: 'Subjects'
            },
            labels: {
                enabled: false
            },
            tickLength: 0
        },
        yAxis: {
            min: 0,
            max: 100,
            title: {
                text: 'Attendance %'
            },
            tickInterval: 25
        },
        legend: {
            align: 'center',
            verticalAlign: 'bottom',
            layout: 'horizontal'
        },
        series: [{
            name: 'Attendance % (S-26)',
            data: [], // No data
            color: '#2ECC71',
            marker: {
                symbol: 'circle'
            }
        }],
        credits: {
            enabled: true
        }
    });
});
