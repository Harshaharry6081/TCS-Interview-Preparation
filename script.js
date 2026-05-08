const data = [
    {
        category: "Core Java",
        questions: [
            "JVM, JRE, JDK architecture",
            "Java OOPs concepts",
            "Abstract class (abstract + normal methods)",
            "Multithreading and how Java supports it",
            "Java memory model",
            "Comparable vs Comparator",
            "== operator vs .equals()",
            "Overloading vs Overriding",
            "Exception vs Errors",
            "final, finally, finalize()",
            "String creation types",
            "ArrayList vs LinkedList",
            "Only try {} -> compile time error",
            "Java 8 features (Functional Interface, Lambda, Optional, Stream API)",
            "Java 17 features",
            "Map vs FlatMap",
            "CompletableFuture"
        ]
    },
    {
        category: "Spring & Spring Boot",
        questions: [
            "Spring vs Spring Boot",
            "What is Spring Boot and why it is used",
            "Auto configuration in Spring Boot",
            "Embedded server",
            "Starter dependencies (web, data-jpa, security)",
            "Dependency Injection and types of it",
            "Spring Bean lifecycle & scopes",
            "@Autowire and scope",
            "@Controller vs @RestController",
            "@SpringBootApplication internally",
            "application.properties vs yaml",
            "Database configuration",
            "Spring profiles",
            "REST API in Spring Boot"
        ]
    },
    {
        category: "Microservices & Web",
        questions: [
            "Monolithic vs Microservices",
            "Microservices failing, how to handle?",
            "API Gateway",
            "Service Registry",
            "Circuit Breaker",
            "Put vs Patch",
            "JWT token (Header, Payload, Signature)",
            "HTTP Status codes",
            "Authentication vs Authorization",
            "Types of Communication in Microservices"
        ]
    },
    {
        category: "Coding & Misc",
        questions: [
            "String: How to remove 'e' in 'engineer'",
            "Array [1, 10, 20]: How to sort (sort())",
            "If Exception in client call, how to handle without showing error in UI?",
            "What are Stored Procedures used for?",
            "Two tables and get all records (SQL Joins)",
            "Delete vs Truncate",
            "Containerization vs Orchestration",
            "Kubernetes uses",
            "Agile mode (velocity)"
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app-container');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const progressCount = document.getElementById('progress-count');

    let totalTasks = 0;
    let completedTasks = 0;

    // Load progress from local storage
    const savedProgress = JSON.parse(localStorage.getItem('tcsPrepProgress')) || {};

    data.forEach((cat, catIndex) => {
        const card = document.createElement('div');
        card.className = 'category-card';
        
        const title = document.createElement('h2');
        title.className = 'category-title';
        title.innerHTML = `${cat.category} <span>${cat.questions.length}</span>`;
        card.appendChild(title);

        const list = document.createElement('ul');
        list.className = 'question-list';

        cat.questions.forEach((q, qIndex) => {
            totalTasks++;
            const taskId = `task-${catIndex}-${qIndex}`;
            const isCompleted = savedProgress[taskId] || false;
            
            if (isCompleted) completedTasks++;

            const listItem = document.createElement('li');
            listItem.className = `question-item ${isCompleted ? 'completed' : ''}`;
            
            listItem.innerHTML = `
                <label class="checkbox-wrapper">
                    <input type="checkbox" id="${taskId}" ${isCompleted ? 'checked' : ''}>
                    <span class="checkmark"></span>
                </label>
                <span class="question-text">${q}</span>
            `;

            // Handle click
            const checkbox = listItem.querySelector('input');
            checkbox.addEventListener('change', (e) => {
                const checked = e.target.checked;
                savedProgress[taskId] = checked;
                localStorage.setItem('tcsPrepProgress', JSON.stringify(savedProgress));
                
                if (checked) {
                    listItem.classList.add('completed');
                    completedTasks++;
                } else {
                    listItem.classList.remove('completed');
                    completedTasks--;
                }
                
                updateProgress();
            });

            // Also allow clicking the whole item
            listItem.addEventListener('click', (e) => {
                if(e.target.tagName !== 'INPUT' && !e.target.classList.contains('checkmark')) {
                    checkbox.checked = !checkbox.checked;
                    checkbox.dispatchEvent(new Event('change'));
                }
            });

            list.appendChild(listItem);
        });

        card.appendChild(list);
        appContainer.appendChild(card);
    });

    function updateProgress() {
        const percentage = Math.round((completedTasks / totalTasks) * 100) || 0;
        progressBar.style.width = `${percentage}%`;
        progressText.textContent = `${percentage}% Completed`;
        progressCount.textContent = `${completedTasks}/${totalTasks} Topics`;
    }

    // Initial render
    updateProgress();
});
