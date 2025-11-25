$(document).ready(function() {
    // Load history when page loads
    loadHistory();
    
    // Handle form submission
    $('#triangleForm').on('submit', function(e) {
        e.preventDefault();
        
        const sideLength = parseFloat($('#sideLength').val());
        
        if (isNaN(sideLength) || sideLength <= 0) {
            alert('Please enter a valid positive number for the side length.');
            return;
        }
        
        // Show loading state
        const $submitBtn = $(this).find('button[type="submit"]');
        const originalBtnText = $submitBtn.html();
        $submitBtn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Calculating...');
        
        // Send AJAX request to calculate
        $.ajax({
            url: '/calculate',
            type: 'POST',
            data: { sideLength: sideLength },
            success: function(response) {
                // Update results
                updateResults(response);
                // Reload history to show the new calculation
                loadHistory();
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred while calculating. Please try again.');
            },
            complete: function() {
                // Reset button state
                $submitBtn.prop('disabled', false).html(originalBtnText);
            }
        });
    });
    
    // Function to load calculation history
    function loadHistory() {
        $.get('/history', function(data) {
            const $tbody = $('#historyTableBody');
            $tbody.empty();
            
            if (data.length === 0) {
                $tbody.append('<tr><td colspan="5" class="text-center">No calculations yet</td></tr>');
                return;
            }
            
            data.forEach((triangle, index) => {
                const date = new Date(triangle.createdAt).toLocaleString();
                $tbody.append(`
                    <tr>
                        <td>${index + 1}</td>
                        <td>${triangle.sideLength.toFixed(2)} units</td>
                        <td>${triangle.area.toFixed(2)} units²</td>
                        <td>${triangle.perimeter.toFixed(2)} units</td>
                        <td>${date}</td>
                    </tr>
                `);
                
                // Update the visual triangle with the latest calculation
                if (index === 0) {
                    updateTriangleVisual(triangle.sideLength);
                }
            });
        }).fail(function() {
            console.error('Failed to load history');
        });
    }
    
    // Function to update the results display
    function updateResults(triangle) {
        $('#areaResult').text(triangle.area.toFixed(2) + ' units²');
        $('#perimeterResult').text(triangle.perimeter.toFixed(2) + ' units');
        
        // Update the visual triangle
        updateTriangleVisual(triangle.sideLength);
    }
    
    // Function to update the visual triangle size based on side length
    function updateTriangleVisual(sideLength) {
        // Calculate the height of the equilateral triangle (h = (√3/2) * a)
        const height = (Math.sqrt(3) / 2) * sideLength;
        
        // Scale the triangle to fit the container while maintaining aspect ratio
        const containerWidth = $('.triangle-container').width();
        const scale = Math.min(1, (containerWidth * 0.8) / (sideLength * 1.5));
        
        const scaledSide = sideLength * scale;
        const scaledHeight = height * scale;
        
        // Update the triangle dimensions
        $('.triangle-equilateral').css({
            'border-left-width': `${scaledSide / 2}px`,
            'border-right-width': `${scaledSide / 2}px`,
            'border-bottom-width': `${scaledHeight}px`
        });
        
        // Update the side length label
        $('.side-length').text(`${sideLength.toFixed(2)}`);
    }
    
    // Handle window resize to adjust the triangle size
    let resizeTimer;
    $(window).on('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            const lastSideLength = parseFloat($('#sideLength').val()) || 100;
            updateTriangleVisual(lastSideLength);
        }, 250);
    });
});
