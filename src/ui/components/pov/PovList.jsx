import React, { memo } from 'react';
import { Box, Typography, Pagination, Stack, Skeleton, Card, CardContent, Divider, Grid } from '@mui/material';
import PovCard from './PovCard';

const PovList = memo(({
  povs = [],
  loading = false,
  onDelete,
  onEdit,
  onPublish,
  likedPovIds = [],
  currentPage = 0,
  totalPages = 1,
  onPageChange,
  emptyMessage = 'No POVs found',
}) => {
  if (loading) {
    return (
      <Stack spacing={3}>
        {[1, 2, 3].map((item) => (
          <Card key={item} sx={{ borderRadius: 4, border: 'none', boxShadow: (theme) => theme.shadows[1], bgcolor: 'background.paper', mb: 3 }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3 }, pb: '16px !important' }}>
              <Grid container spacing={2} wrap="nowrap">
                <Grid>
                  <Skeleton variant="circular" width={48} height={48} animation="wave" />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Skeleton variant="text" width="30%" height={24} animation="wave" />
                    <Skeleton variant="text" width="10%" height={24} animation="wave" />
                  </Box>
                  <Skeleton variant="text" width="60%" height={32} animation="wave" sx={{ mb: 1 }} />
                  <Skeleton variant="rectangular" width="100%" height={80} animation="wave" sx={{ borderRadius: 2, mb: 2 }} />
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Skeleton variant="rounded" width={80} height={32} animation="wave" sx={{ borderRadius: 4 }} />
                    <Skeleton variant="rounded" width={80} height={32} animation="wave" sx={{ borderRadius: 4 }} />
                    <Skeleton variant="rounded" width={80} height={32} animation="wave" sx={{ borderRadius: 4 }} />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
      </Stack>
    );
  }

  if (!povs || povs.length === 0) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column',
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '300px',
          bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
          borderRadius: 4,
          border: '2px dashed',
          borderColor: 'divider',
          textAlign: 'center',
          p: 4
        }}
      >
        <Typography variant="h6" fontWeight={700} color="textSecondary" gutterBottom>
          Nothing to see here
        </Typography>
        <Typography variant="body1" color="textSecondary" sx={{ opacity: 0.7 }}>
          {emptyMessage}
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Stack spacing={3}>
        {povs.map((pov) => (
          <PovCard
            key={pov.id}
            pov={pov}
            onDelete={onDelete}
            onEdit={onEdit}
            onPublish={onPublish}
            isLiked={likedPovIds.includes(pov.id)}
            showActions={!!(onDelete || onEdit || onPublish)}
          />
        ))}
      </Stack>

      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" sx={{ mt: 6, mb: 2 }}>
          <Pagination
            count={totalPages}
            page={currentPage + 1}
            onChange={(e, page) => onPageChange?.(page - 1)}
            color="primary"
            size="large"
            sx={{
              '& .MuiPaginationItem-root': {
                fontWeight: 700,
                borderRadius: 2
              }
            }}
          />
        </Box>
      )}
    </Box>
  );
});

export default PovList;
