// Duplicate Application Manager - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    
    // Add select all/none functionality for duplicate groups
    const duplicateGroups = document.querySelectorAll('.duplicate-group');
    
    duplicateGroups.forEach(group => {
        const groupHeader = group.querySelector('.group-header');
        const checkboxes = group.querySelectorAll('input[type="checkbox"]');
        
        // Add select all/none buttons to each group
        const selectControls = document.createElement('div');
        selectControls.className = 'select-controls';
        selectControls.innerHTML = `
            <button type="button" class="btn-select-all">Select All</button>
            <button type="button" class="btn-select-none">Select None</button>
        `;
        
        groupHeader.appendChild(selectControls);
        
        // Select all functionality
        const selectAllBtn = selectControls.querySelector('.btn-select-all');
        selectAllBtn.addEventListener('click', function() {
            checkboxes.forEach(checkbox => {
                checkbox.checked = true;
            });
        });
        
        // Select none functionality
        const selectNoneBtn = selectControls.querySelector('.btn-select-none');
        selectNoneBtn.addEventListener('click', function() {
            checkboxes.forEach(checkbox => {
                checkbox.checked = false;
            });
        });
    });
    
    // Add confirmation for file removal
    const removeForm = document.querySelector('.duplicates-form');
    if (removeForm) {
        removeForm.addEventListener('submit', function(e) {
            const selectedFiles = document.querySelectorAll('input[name="files"]:checked');
            
            if (selectedFiles.length === 0) {
                e.preventDefault();
                alert('Please select at least one file to remove.');
                return;
            }
            
            const confirmed = confirm(`Are you sure you want to remove ${selectedFiles.length} selected file(s)? This action cannot be undone.`);
            if (!confirmed) {
                e.preventDefault();
            }
        });
    }
    
    // Add smooth scrolling for better UX
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading state for scan button
    const scanForm = document.querySelector('.scan-form');
    if (scanForm) {
        scanForm.addEventListener('submit', function() {
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Scanning...';
            submitBtn.disabled = true;
        });
    }
    
    // Add file path copy functionality
    const filePaths = document.querySelectorAll('.file-path, .app-path');
    filePaths.forEach(pathElement => {
        pathElement.style.cursor = 'pointer';
        pathElement.title = 'Click to copy path';
        
        pathElement.addEventListener('click', function() {
            const text = this.textContent;
            navigator.clipboard.writeText(text).then(() => {
                // Show temporary feedback
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                this.style.color = '#28a745';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.color = '#6c757d';
                }, 1000);
            });
        });
    });
}); 